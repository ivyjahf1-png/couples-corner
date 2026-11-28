export async function generateVideoPreview(
  videoUrl: string,
  outputFormat = "jpeg"
): Promise<string | null> {
  if (!videoUrl) return null;

  const fallbackUrl = "/videos/placeholder-" + outputFormat + "." + outputFormat;

  if (typeof window === "undefined" || typeof document === "undefined") {
    return fallbackUrl;
  }

  const normalizedFormat = outputFormat.toLowerCase();
  const mimeType =
    normalizedFormat === "png"
      ? "image/png"
      : normalizedFormat === "webp"
      ? "image/webp"
      : "image/jpeg";

  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;

    let settled = false;

    const finish = (result: string) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      video.onloadedmetadata = null;
      video.onseeked = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
      resolve(result);
    };

    const timeoutId = window.setTimeout(() => {
      finish(fallbackUrl);
    }, 8000);

    video.onloadedmetadata = () => {
      try {
        const targetTime =
          Number.isFinite(video.duration) && video.duration > 0
            ? video.duration * 0.3
            : 0.3;
        video.currentTime = Math.max(0, targetTime);
      } catch {
        finish(fallbackUrl);
      }
    };

    video.onseeked = () => {
      try {
        const width = video.videoWidth || 640;
        const height = video.videoHeight || 360;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          finish(fallbackUrl);
          return;
        }

        ctx.drawImage(video, 0, 0, width, height);
        const dataUrl = canvas.toDataURL(mimeType, 0.85);
        finish(dataUrl);
      } catch {
        finish(fallbackUrl);
      }
    };

    video.onerror = () => {
      finish(fallbackUrl);
    };

    video.src = videoUrl;
  });
}

export function defaultPreviewUrl(): string {
  return "/videos/no-preview-available.png";
}