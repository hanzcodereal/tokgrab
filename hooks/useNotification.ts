"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type NotificationType = "success" | "error" | "info";

export interface NotificationState {
  message: string;
  type: NotificationType;
  visible: boolean;
}

export function useNotification() {
  const [notification, setNotification] = useState<NotificationState | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const notify = useCallback(
    (message: string, type: NotificationType = "info") => {
      clearTimers();
      setNotification({ message, type, visible: false });

      timers.current.push(
        window.setTimeout(() => setNotification({ message, type, visible: true }), 20),
        window.setTimeout(
          () => setNotification((prev) => (prev ? { ...prev, visible: false } : prev)),
          3200,
        ),
        window.setTimeout(() => setNotification(null), 3500),
      );
    },
    [clearTimers],
  );

  return { notification, notify };
}
