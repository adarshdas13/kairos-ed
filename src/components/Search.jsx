
import { RiSearchLine } from "@remixicon/react";

export default function Search() {
  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search for anything"
        className="w-full py-2.5 pl-5 pr-14 rounded-full border border-neutral-200 shadow-util outline-none focus:border-emerald-500 transition-colors"
      />

      <button
        type="button"
        aria-label="Search"
        className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-emerald-500 text-white border border-black hover:bg-emerald-600 transition-colors"
      >
        <RiSearchLine size={18} />
      </button>
    </div>
  );
}
