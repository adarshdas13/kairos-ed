import { RiBookOpenLine } from "@remixicon/react"

export default function Logo() {
  return (
    <div className="flex items-center gap-1">
      <span className="bg-emerald-600 text-white size-8 flex items-center justify-center rounded-lg">
        <RiBookOpenLine size={24} />
      </span>
      <span className="font-bold text-xl tracking-tight">Kairos</span>
    </div>
  )
}
