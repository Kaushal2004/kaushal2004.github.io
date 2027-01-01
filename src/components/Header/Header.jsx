import './Header.css';

export default function Header({ logo, nav, ariaLabel }) {
  const dot = logo.endsWith('.');
  const word = dot ? logo.slice(0, -1) : logo;
  return (
    <header className="top">
      <div className="in">
        <b>
          {word}
          {dot && <i>.</i>}
        </b>
        <nav aria-label={ariaLabel}>
          {nav.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
