import { casa } from "../data/casa";

export function BotaoWhatsapp() {
  return (
    <a href={casa.whatsapp.link} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-lg ring-2 ring-white hover:bg-[#0e7039] print:hidden">
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" /><path d="M9 8.5c0 3.5 3 6.500 6.500 6.500l1-1.800-2.200-1.200-1 .9a5 5 0 0 1-2.200-2.200l.9-1L10.800 7.5z" /></svg>
    </a>
  );
}
