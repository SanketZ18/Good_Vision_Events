import { BRAND_CONFIG, getWhatsAppUrl } from "@/lib/brand";

function WhatsAppBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20.52 3.48A11.82 11.82 0 0 0 12.09 0C5.55 0 .23 5.32.23 11.86c0 2.09.55 4.13 1.59 5.93L.13 24l6.35-1.66a11.86 11.86 0 0 0 5.61 1.43h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.14-3.44-8.43Z"
        fill="currentColor"
      />
      <path
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.57-.35Z"
        fill="white"
      />
    </svg>
  );
}

function InstagramBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="floating-instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEDA75" />
          <stop offset="0.45" stopColor="#FA7E1E" />
          <stop offset="0.72" stopColor="#D62976" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#floating-instagram-gradient)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" stroke="url(#floating-instagram-gradient)" strokeWidth="2.2" />
      <circle cx="17.3" cy="6.8" r="1.2" fill="#D62976" />
    </svg>
  );
}

export function FloatingSocialLinks() {
  const whatsappUrl = getWhatsAppUrl();
  const instagramUrl = BRAND_CONFIG.instagramUrl;

  if (!whatsappUrl && !instagramUrl) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-2 sm:bottom-6 sm:right-6">
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Contact Good Vision Event Management on WhatsApp"
          title="Chat with us on WhatsApp"
          className="group relative inline-flex h-9 w-9 items-center justify-center text-[#25D366] drop-shadow-[0_3px_5px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_6px_10px_rgba(37,211,102,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-10 sm:w-10"
        >
          <WhatsAppBrandIcon />
        </a>
      ) : null}

      {instagramUrl ? (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Follow Good Vision Event Management on Instagram"
          title="Follow us on Instagram"
          className="group relative inline-flex h-9 w-9 items-center justify-center drop-shadow-[0_3px_5px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_6px_10px_rgba(214,41,118,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62976] focus-visible:ring-offset-2 sm:h-10 sm:w-10"
        >
          <InstagramBrandIcon />
        </a>
      ) : null}
    </div>
  );
}
