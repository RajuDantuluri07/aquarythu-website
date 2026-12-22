import { WHATSAPP_URL } from '@/lib/site';

// Floating "chat on WhatsApp" button, shown on every page (rendered in layout).
export default function WhatsAppButton() {
  return (
    <>
      <a
        href={WHATSAPP_URL}
        className="wa-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AquaRythu on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
          <path d="M16.04 3C9.4 3 4.02 8.38 4.02 15.02c0 2.12.55 4.19 1.6 6.01L4 29l8.14-1.59a12 12 0 0 0 3.9.65h.01c6.63 0 12.02-5.38 12.02-12.02A11.95 11.95 0 0 0 16.04 3Zm0 21.99h-.01c-1.18 0-2.34-.32-3.35-.92l-.24-.14-4.83.94.99-4.71-.16-.25a9.94 9.94 0 0 1-1.52-5.29c0-5.5 4.47-9.97 9.98-9.97 2.66 0 5.17 1.04 7.05 2.92a9.9 9.9 0 0 1 2.92 7.05c0 5.5-4.48 9.97-9.99 9.97Zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
      <style>{`
        .wa-float {
          position: fixed; right: 18px; bottom: 18px; z-index: 90;
          width: 48px; height: 48px; border-radius: 50%;
          background: #25D366; display: grid; place-items: center;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .wa-float:hover { transform: translateY(-2px) scale(1.04); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3); }
        .wa-float:focus-visible { outline: 3px solid #0B1B33; outline-offset: 3px; }
        @media (max-width: 480px) { .wa-float { right: 14px; bottom: 14px; width: 46px; height: 46px; } }
      `}</style>
    </>
  );
}
