"use client";

export interface UsePresenceResult {
  isOnline: boolean;
  lastSeen?: string | number | Date | null;
}

export function usePresence(
  _userId?: string | null,
  initialOnline = false
): UsePresenceResult {
  return {
    isOnline: Boolean(initialOnline),
    lastSeen: null,
  };
}