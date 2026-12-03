import { useState } from "react";

const ChangeCalculator = ({ total, received, onReceivedChange }) => {
  const change = received - total;

  return (
    <div className="change-calculator">
      <label>
        Recibido
        <input
          type="number"
          value={received}
          onChange={(e) => onReceivedChange(e.target.value)}
          placeholder="0"
        />
      </label>
      <div className="change-row">
        <span>Cambio</span>
        <span>${change >= 0 ? change : 0}</span>
      </div>
    </div>
  );
};

export default ChangeCalculator;
