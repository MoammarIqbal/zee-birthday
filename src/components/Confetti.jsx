const pieces = [
  { left: '8%', duration: 5.8, delay: 0.0, size: 14, char: '✿' },
  { left: '18%', duration: 6.2, delay: 0.3, size: 18, char: '♥' },
  { left: '30%', duration: 5.5, delay: 0.8, size: 12, char: '✦' },
  { left: '44%', duration: 6.4, delay: 0.2, size: 16, char: '✿' },
  { left: '56%', duration: 5.9, delay: 1.0, size: 18, char: '♥' },
  { left: '69%', duration: 6.1, delay: 0.5, size: 12, char: '✦' },
  { left: '82%', duration: 5.7, delay: 0.9, size: 16, char: '✿' },
  { left: '92%', duration: 6.3, delay: 0.1, size: 14, char: '♥' },
];

export default function Confetti() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
            fontSize: `${piece.size}px`,
          }}
        >
          {piece.char}
        </span>
      ))}
    </div>
  );
}
