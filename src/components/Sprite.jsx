const P = { fill: 'none', stroke: 'currentColor', style: { strokeWidth: 'var(--sw,1.6)' } }
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" {...P} /><path d="M8.5 12.5l2.5 2.5 4.5-5" {...P} /></symbol>
        <symbol id="i-dome" viewBox="0 0 24 24"><path d="M5 20v-8a7 7 0 0114 0v8z" {...P} /><ellipse cx="12" cy="13" rx="2" ry="3" {...P} /></symbol>
        <symbol id="i-cart" viewBox="0 0 24 24"><path d="M7 3v13h9M7 8h6" {...P} /><circle cx="9" cy="19" r="2" {...P} /><circle cx="17" cy="19" r="2" {...P} /></symbol>
        <symbol id="i-stack" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" {...P} /></symbol>
        <symbol id="i-tool" viewBox="0 0 24 24"><path d="M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3l9-9z" {...P} /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" {...P} /><path d="M12 8v8M8 12h8" {...P} /></symbol>
        <symbol id="i-gas" viewBox="0 0 24 24"><rect x="8" y="7" width="8" height="14" rx="3" {...P} /><path d="M10 7V4h4v3" {...P} /></symbol>
        <symbol id="i-factory" viewBox="0 0 24 24"><path d="M3 20V9l6 4V9l6 4V5h3v15z" {...P} /></symbol>
        <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" {...P} /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" {...P} /></symbol>
        <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" {...P} /><path d="M8.5 13l-1.5 8 5-3 5 3-1.5-8" {...P} /></symbol>
      </defs>
    </svg>
  )
}
