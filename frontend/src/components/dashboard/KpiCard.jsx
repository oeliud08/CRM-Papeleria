const KpiCard = ({ label, value, change }) => {
  return (
    <div className="kpi-card">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      <p className="kpi-change">{change}</p>
    </div>
  );
};

export default KpiCard;