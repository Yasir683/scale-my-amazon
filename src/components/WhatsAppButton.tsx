export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923214542449"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed bottom-8 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_40px_#FF990099] motion-safe:animate-[whatsappFloat_2s_ease-in-out_infinite] transition-colors hover:bg-[#20BA5A] sm:right-10 sm:h-20 sm:w-20"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        className="h-10 w-10 sm:h-12 sm:w-12"
      >
        <path
          d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2Z"
          stroke="white"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 6.5c-.5-.2-1.1 0-1.4.5-.7 1-.4 2.4.3 3.7 1.3 2.4 3.6 4.5 6.3 5.5 1.4.5 2.6.3 3.3-.7.4-.6.5-1.4 0-1.7l-2.5-1.2c-.4-.2-.7 0-1 .4l-.7.8c-1.9-.8-3.2-2.1-4-4l.8-.8c.3-.3.4-.6.2-1Z"
          fill="white"
        />
      </svg>
    </a>
  );
}