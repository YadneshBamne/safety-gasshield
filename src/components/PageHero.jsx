import Split from './Split'

export default function PageHero({ label, title, children }) {
  return (
    <section className="phero">
      <div className="w">
        <div className="label">{label}</div>
        <Split as="h1" immediate text={title} />
        {children && <p className="p18">{children}</p>}
      </div>
    </section>
  )
}
