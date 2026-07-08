export default function Marquee({ text, separator = '•', className = '', slow = false }) {
  const item = (key) => (
    <span key={key} className="flex items-center shrink-0 pr-6">
      {text}
      <span className="text-papaya px-6">{separator}</span>
    </span>
  )

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee-track ${slow ? 'animate-marquee-slow' : 'animate-marquee'}`}>
        {item('a')}{item('b')}{item('c')}{item('d')}
      </div>
    </div>
  )
}
