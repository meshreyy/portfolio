export default function Loading() {
  return (
    <main className="fixed inset-0 z-[100] grid place-items-center bg-[#171614] text-[#eeeae2]">
      <div className="flex flex-col items-center gap-4" role="status" aria-label="Loading portfolio">
        <span className="text-2xl font-semibold tracking-[-0.08em]">SJ<span className="text-[#b99d75]">.</span></span>
        <span className="h-px w-12 animate-pulse bg-[#b99d75]" />
        <span className="sr-only">Loading portfolio</span>
      </div>
    </main>
  );
}
