export default function Stars({ rating, reviews }) {
  const full = Math.round(rating);
  return (
    <span className="stars" title={`${rating} / 5`}>
      {"★".repeat(full)}<span className="off">{"★".repeat(5 - full)}</span>
      <small> {rating}{reviews ? ` (${reviews})` : ""}</small>
    </span>
  );
}
