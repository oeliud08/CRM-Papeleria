const KpiCard = ({ label, value, subtext, alert }) => {
  return (
    <div className={alert ? "kpi-card alert" : "kpi-card"}>
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      <p className="kpi-subtext">{subtext}</p>
    </div>
  );
};

export default KpiCard;
