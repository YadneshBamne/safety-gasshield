// Blueprint placeholder for product photography. Swap for <img> once photos are supplied.
export default function Art({ id, className = '' }) {
  return <div className={`art ${className}`}><svg><use href={`#${id}`} /></svg></div>
}
