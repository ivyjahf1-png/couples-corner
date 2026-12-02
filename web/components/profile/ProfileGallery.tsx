
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type PointerEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { getSupabaseClient } from "../../lib/supabase/client";
import {
  PROFILE_PHOTOS_BUCKET,
  uploadFileDirect,
} from "../../lib/utils/direct-upload";

export interface ProfilePhoto {
  id: string;
  photo_url: string;
  storage_path?: string | null;
  display_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface ProfileGalleryProps {
  photos: ProfilePhoto[];
  currentUserId: string | null;
  profileUserId: string;
  name: string;
  avatarUrl: string | null;
  isOnline: boolean;
  hobbies: string[];
  onPhotoUploaded?: () => void;
  onPhotoDeleted?: (photoId: string) => void;
  onReorder?: (photoId: string, newOrder: number) => void;
}

export function ProfileGallery({
  photos,
  currentUserId,
  profileUserId,
  name,
  avatarUrl,
  isOnline,
  hobbies = [],
  onPhotoUploaded,
  onPhotoDeleted,
}: ProfileGalleryProps) {
  const router = useRouter();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [feedback, setFeedback] = useState<{
    tone: "ok" | "err";
    text: string;
  } | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    deltaX: number;
  } | null>(null);

  const suppressClickRef = useRef(false);

  const totalPhotos = photos.length;
  const activePhoto = photos[activeIndex];

  const isOwner =
    currentUserId !== null &&
    currentUserId === profileUserId;

  const refreshGallery = useCallback(() => {
    if (onPhotoUploaded) {
      onPhotoUploaded();
    } else {
      router.refresh();
    }
  }, [onPhotoUploaded, router]);

  // Keep the active index valid when photos change.
  useEffect(() => {
    setActiveIndex((prev) =>
      Math.min(prev, Math.max(0, photos.length - 1))
    );
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      totalPhotos <= 1
        ? 0
        : (prev - 1 + totalPhotos) % totalPhotos
    );
  }, [totalPhotos]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      totalPhotos <= 1
        ? 0
        : (prev + 1) % totalPhotos
    );
  }, [totalPhotos]);

  // Swipe navigation.
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    const target = e.target;

    if (
      target instanceof Element &&
      target.closest("button, a, input, label")
    ) {
      return;
    }

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      deltaX: 0,
    };

    suppressClickRef.current = false;

    e.currentTarget.setPointerCapture(e.pointerId);

    setIsDragging(true);
    setDragOffsetX(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== e.pointerId) return;

    const delta = e.clientX - drag.startX;

    drag.deltaX = delta;

    setDragOffsetX(delta);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== e.pointerId) return;

    const delta = drag.deltaX;

    if (Math.abs(delta) > 8) {
      suppressClickRef.current = true;
    }

    if (Math.abs(delta) > 50) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    dragRef.current = null;

    setIsDragging(false);
    setDragOffsetX(0);
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);
  };

  // Keyboard navigation.
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  // Side-zone click navigation.
  const handleCarouselClick = (e: MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    if (totalPhotos <= 1) return;

    const target = e.target;

    if (
      target instanceof Element &&
      target.closest("button, a, input, label")
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (x < rect.width / 3) {
      goPrev();
    } else if (x > (rect.width * 2) / 3) {
      goNext();
    }
  };

  // Upload photo.
  const handleAddPhoto = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file || !currentUserId || !isOwner || isUploading) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setFeedback({
        tone: "err",
        text: "Please select an image file.",
      });
      e.target.value = "";
      return;
    }

    setIsUploading(true);
    setFeedback(null);

    try {
      const supabase = getSupabaseClient();

      const uploaded = await uploadFileDirect(
        currentUserId,
        file,
        {
          bucket: PROFILE_PHOTOS_BUCKET,
          profilePhoto: true,
        }
      );

      if (!uploaded.ok) {
        setFeedback({
          tone: "err",
          text: uploaded.error,
        });
        return;
      }

      const { error: insertError } = await supabase
        .from("profile_photos")
        .insert({
          user_id: currentUserId,
          photo_url: uploaded.publicUrl,
          storage_path: uploaded.storagePath,
          display_order: totalPhotos,
          is_primary: totalPhotos === 0,
        });

      if (insertError) {
        await supabase.storage
          .from(PROFILE_PHOTOS_BUCKET)
          .remove([uploaded.storagePath]);

        console.error("Photo insert error:", insertError);

        setFeedback({
          tone: "err",
          text: "Failed to save photo. Please try again.",
        });

        return;
      }

      setFeedback({
        tone: "ok",
        text: "Photo uploaded successfully.",
      });

      refreshGallery();
    } catch (error) {
      console.error("Photo upload error:", error);

      setFeedback({
        tone: "err",
        text: "Failed to upload photo. Please try again.",
      });
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  // Delete photo.
  const handleDeletePhoto = async (photo: ProfilePhoto) => {
    if (!currentUserId || !isOwner || isDeleting) return;

    if (!window.confirm("Delete this photo?")) return;

    setIsDeleting(true);
    setFeedback(null);

    try {
      const supabase = getSupabaseClient();

      const { error } = await supabase
        .from("profile_photos")
        .delete()
        .eq("id", photo.id)
        .eq("user_id", currentUserId);

      if (error) {
        console.error("Photo delete error:", error);

        setFeedback({
          tone: "err",
          text: "Failed to delete photo.",
        });

        return;
      }

      if (photo.storage_path) {
        const { error: storageError } = await supabase.storage
          .from(PROFILE_PHOTOS_BUCKET)
          .remove([photo.storage_path]);

        if (storageError) {
          console.error("Storage cleanup error:", storageError);
        }
      }

      setActiveIndex((prev) =>
        Math.max(0, Math.min(prev, totalPhotos - 2))
      );

      setFeedback({
        tone: "ok",
        text: "Photo deleted successfully.",
      });

      onPhotoDeleted?.(photo.id);

      refreshGallery();
    } catch (error) {
      console.error("Photo deletion error:", error);

      setFeedback({
        tone: "err",
        text: "Failed to delete photo.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-t-[2rem] bg-[#0F0C1B]">

      {/* Hero gallery */}
      <div
        ref={carouselRef}
        className="relative h-[420px] w-full touch-pan-y outline-none"
        tabIndex={0}
        role="region"
        aria-label="Profile photo gallery"
        onKeyDown={handleKeyDown}
        onClick={handleCarouselClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
      >

        {/* Active photo */}
        {activePhoto ? (
          <div
            className="absolute inset-0"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 90%, transparent 100%)",
            }}
          >
            <Image
              src={activePhoto.photo_url}
              alt={`Photo ${activeIndex + 1} of ${totalPhotos}`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1A1726]">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={`${name}'s avatar`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            ) : (
              <p className="text-lg text-white/50">
                No photos yet
              </p>
            )}
          </div>
        )}

        {/* Top gradient */}
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#0F0C1B] to-transparent pointer-events-none" />

        {/* Bottom gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Profile information */}
        <div className="absolute bottom-12 left-4 right-4 z-10 pointer-events-none">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white">
              {name}
            </h2>

            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isOnline ? "bg-green-400" : "bg-white/30"
              }`}
              title={isOnline ? "Online" : "Offline"}
              aria-label={isOnline ? "Online" : "Offline"}
            />
          </div>

          {hobbies.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {hobbies.slice(0, 4).map((hobby) => (
                <span
                  key={hobby}
                  className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur"
                >
                  {hobby}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Navigation arrows */}
        {totalPhotos > 1 && (
          <>
            <button
              type="button"
              className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/30"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/30"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Progress dots */}
        {totalPhotos > 1 && (
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "scale-100 bg-[#FF7A00]"
                    : "scale-50 bg-white/30"
                }`}
                aria-label={`Go to photo ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(index);
                }}
              />
            ))}
          </div>
        )}

        {/* Drag indicator */}
        {isDragging && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-black/30">
            <span className="text-sm text-white/80">
              Swipe {dragOffsetX < 0 ? "left" : "right"} to navigate
            </span>
          </div>
        )}
      </div>

      {/* Owner controls */}
      {isOwner && (
        <div className="absolute right-4 top-12 z-20 flex flex-col items-end gap-2">

          <label className={`flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs text-white backdrop-blur-sm transition hover:bg-white/30 ${
            isUploading ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          }`}>
            <Plus className="h-3.5 w-3.5" />

            {isUploading ? "Uploading..." : "Add Photo"}

            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={isUploading}
              onChange={handleAddPhoto}
              aria-label="Upload profile photo"
            />
          </label>

          {activePhoto && (
            <button
              type="button"
              disabled={isDeleting}
              className="flex items-center gap-1.5 rounded-full bg-red-500/80 px-3 py-1.5 text-xs text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleDeletePhoto(activePhoto)}
            >
              <X className="h-3.5 w-3.5" />
              {isDeleting ? "Removing..." : "Remove"}
            </button>
          )}
        </div>
      )}

      {/* Upload/delete feedback */}
      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`px-4 pb-2 text-xs ${
            feedback.tone === "ok"
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {feedback.text}
        </p>
      )}

    </div>
  );
}

export default ProfileGallery;
