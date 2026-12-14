// Petite illustration SVG d'une plante en pot (remplaçable par de vraies photos)
const SHAPES = {
  broad: { angles: [-65, -35, -10, 15, 40, 65], len: 38, w: 13 },
  tall: { angles: [-22, -10, 0, 10, 22], len: 52, w: 6 },
  rosette: { angles: [-75, -50, -25, 0, 25, 50, 75], len: 26, w: 8 },
  flower: { angles: [-30, -15, 0, 15, 30], len: 40, w: 7 },
  pot: { angles: [], len: 0, w: 0 },
};
export default function PlantArt({ shape = "broad", color = "#3d7a4a", size = 160 }) {
  const s = SHAPES[shape];
  const bx = 50, by = 66;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="plant illustration">
      {s.angles.map((a, i) => (
        <ellipse key={i} cx={bx} cy={by - s.len / 2} rx={s.w} ry={s.len / 2} fill={color} opacity={0.75 + (i % 3) * 0.12} transform={`rotate(${a} ${bx} ${by})`} />
      ))}
      {shape === "flower" && [-30, 0, 30].map((a, i) => (
        <circle key={i} cx={bx + a * 0.6} cy={by - 46 + Math.abs(a) * 0.3} r="5" fill={i === 1 ? "#f4f1ea" : "#e9a9c0"} stroke="#fff" strokeWidth="1" />
      ))}
      <path d="M30 66h40l-5 26a4 4 0 01-4 3H39a4 4 0 01-4-3z" fill="#e6dfd0" />
      <rect x="28" y="63" width="44" height="6" rx="3" fill="#d8d0bf" />
    </svg>
  );
}
