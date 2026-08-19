// Renders attendance days as old roll-call tally marks: four uprights
// and a diagonal strike per group of five, the way a register was
// actually hand-marked before anyone typed a number into a box.
function TallyMarks({ count }) {
  const safeCount = Number.isFinite(count) && count > 0 ? count : 0;
  const groups = Math.floor(safeCount / 5);
  const remainder = safeCount % 5;

  return (
    <span className="tally" role="img" aria-label={`${safeCount} days present`}>
      {Array.from({ length: groups }).map((_, i) => (
        <svg key={`g${i}`} className="tally-group" viewBox="0 0 32 22" width="28" height="20">
          <line x1="3" y1="1" x2="3" y2="21" />
          <line x1="10" y1="1" x2="10" y2="21" />
          <line x1="17" y1="1" x2="17" y2="21" />
          <line x1="24" y1="1" x2="24" y2="21" />
          <line x1="0" y1="19" x2="27" y2="2" />
        </svg>
      ))}
      {remainder > 0 && (
        <svg
          className="tally-group"
          viewBox={`0 0 ${remainder * 7 + 3} 22`}
          width={remainder * 6 + 3}
          height="20"
        >
          {Array.from({ length: remainder }).map((_, i) => (
            <line key={`r${i}`} x1={3 + i * 7} y1="1" x2={3 + i * 7} y2="21" />
          ))}
        </svg>
      )}
      {safeCount === 0 && <span className="tally-zero">—</span>}
    </span>
  );
}

export default TallyMarks;
