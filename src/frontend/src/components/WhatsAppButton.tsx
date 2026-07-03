import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phone = "918432877788";
  const message = encodeURIComponent(
    "Hi POTROSA! I'd like to know more about your café.",
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-elevated transition-smooth hover:scale-110 hover:bg-green-600"
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp_fab"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
