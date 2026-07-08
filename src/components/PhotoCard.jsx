export default function PhotoCard({ caption, className = '' }) {
  return (
    <div className={`photo-placeholder relative shrink-0 rounded-xl overflow-hidden border border-white/10 ${className}`}>
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3">
        <p className="text-xs md:text-sm font-medium tracking-wide">{caption}</p>
      </div>
    </div>
  )
}
