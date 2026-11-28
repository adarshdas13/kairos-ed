export default function Button({ label, primary, classes }) {
  return (
    <button
      className={`shadow-util px-6 py-2.5 rounded-full font-medium transition-all ${classes}
    ${
      primary
        ? "bg-emerald-200 hover:bg-emerald-400 focus:bg-emerald-400"
        : "hover:bg-neutral-100 focus:bg-neutral-100"
    }`}
    >
      {label}
    </button>
  );
}
