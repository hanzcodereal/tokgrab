"use client";

import Icon, { type IconName } from "./Icon";
import type { NotificationState, NotificationType } from "@/hooks/useNotification";

const ICONS: Record<NotificationType, IconName> = {
  success: "check",
  error: "alert",
  info: "info",
};

interface NotificationProps {
  notification: NotificationState | null;
}

export default function Notification({ notification }: NotificationProps) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {notification && (
        <div
          className={`toast toast-${notification.type}${notification.visible ? " show" : ""}`}
        >
          <Icon name={ICONS[notification.type]} size={20} />
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
}
