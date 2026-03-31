export default function Envelope({ open, onClick }) {
  return (
    <button className={`envelope ${open ? 'is-open' : ''}`} onClick={onClick} aria-label="Open birthday surprise">
      <span className="envelope-glow" />
      <span className="envelope-sparkle sparkle-a">✦</span>
      <span className="envelope-sparkle sparkle-b">✦</span>

      <span className="envelope-top" />
      <span className="envelope-body">
        <span className="envelope-letter">Zee</span>
        <span className="envelope-heart">♥</span>
      </span>
      <span className="envelope-flap" />
      <span className="envelope-shadow" />
      <span className="envelope-caption">{open ? 'opening…' : 'tap to open'}</span>
    </button>
  );
}
