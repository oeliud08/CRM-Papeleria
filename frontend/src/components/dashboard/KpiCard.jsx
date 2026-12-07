const KpiCard = ({ label, value, subtext, alert, onEdit }) => {
  return (
    <div className={alert ? "kpi-card alert" : "kpi-card"}>
      <p className="kpi-label">
        {label}
        {onEdit && (
          <button
            type="button"
            className="kpi-edit"
            onClick={onEdit}
            title="Editar dinero en caja"
          >
            ✎
          </button>
        )}
      </p>
      <p className="kpi-value">{value}</p>
      <p className="kpi-subtext">{subtext}</p>
    </div>
  );
};

export default KpiCard;