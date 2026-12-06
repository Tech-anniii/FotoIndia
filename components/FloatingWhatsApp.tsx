import { businessInfo } from "@/lib/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={businessInfo.phone.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FotoIndia on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <path d="M16.01 3.2C9.02 3.2 3.34 8.87 3.34 15.86c0 2.24.59 4.43 1.71 6.36L3.2 28.8l6.73-1.77a12.64 12.64 0 006.08 1.55h.01c6.98 0 12.66-5.68 12.66-12.66 0-3.38-1.32-6.56-3.71-8.95a12.58 12.58 0 00-8.96-3.77zm.01 23.25h-.01a10.5 10.5 0 01-5.35-1.46l-.38-.22-3.99 1.05 1.07-3.89-.25-.4a10.48 10.48 0 01-1.61-5.67c0-5.79 4.72-10.5 10.52-10.5 2.8 0 5.44 1.09 7.42 3.08a10.43 10.43 0 013.07 7.43c0 5.79-4.72 10.58-10.49 10.58zm5.77-7.89c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.57-1.88-1.75-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.61-.52-.53-.71-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.63s1.14 3.05 1.3 3.26c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 1.99.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.37.18-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>

      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-[#211a16] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
