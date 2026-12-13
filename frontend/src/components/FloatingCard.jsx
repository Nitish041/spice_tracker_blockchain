function FloatingCard() {
  return (
    <div className="absolute bottom-6 left-6 z-20 w-[290px] rounded-[26px] bg-white px-4 py-4 text-ink shadow-premium transition duration-300 hover:scale-[1.02] sm:bottom-10 sm:left-10">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#f7e4dc] text-xl font-black text-[#d65a31]">
          SC
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-lg font-bold">Spice Export Batch</p>
          <p className="text-sm text-zinc-500">Batch ID: BATCH-SPICE-204</p>
        </div>
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f2f5f7] text-sm font-bold text-[#d65a31]">
          VIEW
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-500">Status</span>
        <span className="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
          Verified
        </span>
      </div>
    </div>
  );
}

export default FloatingCard;
