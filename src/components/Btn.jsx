const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
)

// Primary button: label rolls up and the arrow swaps on hover.
export default function Btn({ href, ghost, type, onClick, children, className = '' }) {
  const cls = `pbtn${ghost ? ' ghost' : ''} ${className}`.trim()
  const inner = (
    <>
      <span className="tx"><span>{children}</span><span aria-hidden="true">{children}</span></span>
      <span className="ar"><Arrow /><Arrow /></span>
    </>
  )
  return href
    ? <a className={cls} href={href} onClick={onClick}>{inner}</a>
    : <button className={cls} type={type || 'button'} onClick={onClick}>{inner}</button>
}
