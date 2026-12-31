export default function Footer() {
  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex h-11 items-center justify-center px-4">
      <div className="pointer-events-auto rounded-full border border-white/10 bg-black/50 px-4 py-1 text-[11px] tracking-wider text-zinc-400 backdrop-blur-md">
        © 2026–2027 <span className="font-medium text-zinc-200">Miro</span> •
        Incursion Edition
      </div>
    </footer>
  );
}
