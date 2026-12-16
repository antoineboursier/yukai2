/** Badge "TIPS" repris de la présentation, avec le numéro du tip. */
export default function TipsBadge({ n }) {
  return (
    <span className="tips-badge">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" stroke="currentColor" strokeWidth="3" />
      </svg>
      Tips {n}
    </span>
  );
}
