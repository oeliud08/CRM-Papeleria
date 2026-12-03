const ChangeCalculator = ({ total, received, onReceivedChange }) => {
  const change = received - total;

  return (
    <div className="change-calculator">
      <span>Recibido:</span>
      <input
        type="number"
        value={received}
        onChange={(e) => onReceivedChange(e.target.value)}
        placeholder="0"
      />
      <span>•</span>
      <span>
        Cambio: <strong>${change >= 0 ? change : 0}</strong>
      </span>
    </div>
  );
};

export default ChangeCalculator;
