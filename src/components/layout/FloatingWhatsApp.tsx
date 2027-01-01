import { whatsappUrl } from "@/data/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl("Hello MP Homes, I am interested in your property offers. Please share the current details and inspection process.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MP Homes on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-white"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.117.553 4.183 1.604 6.006L4 29l8.19-1.57a11.96 11.96 0 0 0 3.814.62h.004C22.625 28.05 28 22.667 28 16.046 28 9.425 22.625 4.04 16.004 3zm0 21.86h-.003a9.94 9.94 0 0 1-5.064-1.386l-.363-.216-3.77.723.75-3.68-.237-.377a9.93 9.93 0 0 1-1.52-5.29c0-5.49 4.47-9.96 9.96-9.96 2.66 0 5.16 1.037 7.04 2.92a9.9 9.9 0 0 1 2.92 7.04c0 5.49-4.47 9.96-9.96 9.96zm5.47-7.46c-.3-.15-1.77-.874-2.045-.974-.274-.1-.474-.15-.674.15-.2.3-.774.974-.95 1.174-.174.2-.35.225-.65.075-.3-.15-1.264-.466-2.408-1.486-.89-.794-1.49-1.775-1.665-2.075-.174-.3-.019-.462.131-.612.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.674-1.625-.924-2.225-.243-.584-.49-.505-.674-.514-.174-.008-.374-.01-.574-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.115 3.23 5.125 4.53.716.31 1.274.494 1.71.633.718.228 1.372.196 1.888.119.576-.086 1.77-.724 2.02-1.423.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35z" />
      </svg>
    </a>
  );
}