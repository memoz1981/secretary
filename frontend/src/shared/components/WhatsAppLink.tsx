import { WHATSAPP_URL } from "@/shared/lib/contact";

/** A plain speech bubble with a handset — recognisable as "chat", without copying anybody's
 *  logo. */
export function ChatIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path
        d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.2c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c.5 1 1.3 1.8 2.3 2.3l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.8-.5.3-1.2.5-1.8.4-2.6-.4-4.6-2.4-5-5-.1-.6.1-1.3.4-1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Opens a WhatsApp chat with us — wa.me works on a phone with the app and on a desktop
 *  through WhatsApp Web. */
export function WhatsAppLink({ label, className }: { label: string; className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={["whatsapp-link", className ?? ""].filter(Boolean).join(" ")}
    >
      <ChatIcon />
      <span>{label}</span>
    </a>
  );
}
