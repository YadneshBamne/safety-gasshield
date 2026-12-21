export default function Icon({ id }) {
  return <svg className="ic"><use href={`#${id}`} /></svg>
}
