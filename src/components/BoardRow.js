export default function BoardRow({ code, place, season, duration }) {
  return (
    <div className="board-row">
      <span className="font-display text-sm tracking-wide text-akane">{code}</span>
      <span className="font-display text-lg text-ink sm:text-xl">{place}</span>
      <span className="dotted-leader hidden sm:block" aria-hidden="true" />
      <span className="font-body text-xs tracking-wide text-moss sm:text-sm">{season}</span>
      <span className="font-body text-xs tracking-wide text-ink/50 sm:text-sm sm:text-right">
        {duration}
      </span>
    </div>
  );
}
