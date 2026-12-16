import { ArrowRight } from 'lucide-react'
export function Advance({
  label,
  onClick,
  disabled,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button className="primary" disabled={disabled} onClick={onClick}>
      {label}
      <ArrowRight />
    </button>
  )
}
export function Choices({
  items,
  pick,
  icons,
}: {
  items: string[]
  pick: (i: number) => void
  icons?: string[]
}) {
  return items.map((t, i) => (
    <button key={i} className="choice" onClick={() => pick(i)}>
      {icons && <span aria-hidden>{icons[i]}</span>}
      {t}
      <ArrowRight size={19} />
    </button>
  ))
}
