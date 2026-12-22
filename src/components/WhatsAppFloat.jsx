import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl('Hello Maisha Power Guidance and Counselling Center, I would like to enquire about your services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#1faa59] px-4 py-3 text-sm font-bold text-white shadow-lift transition hover:scale-105 hover:bg-[#188a49]"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
