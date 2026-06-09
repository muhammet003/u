"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

const WHATSAPP_NUMBER = "905001234567";

export function WhatsAppButton({ message }: { message?: string }) {
  const t = useTranslations("Common");
  const text = encodeURIComponent(message ?? t("whatsapp"));
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="fixed bottom-6 end-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-transform duration-200 hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
    </a>
  );
}
