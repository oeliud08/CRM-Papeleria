import { report, salesByCategory, paymentMethods } from "../services/reports";
import KpiCard from "../components/dashboard/KpiCard";
import CategoryBars from "../components/reports/CategoryBars";
import PaymentBreakdown from "../components/reports/PaymentBreakdown";
import "./Reportes.css";

const Reportes = () => {
  return (
    <div className="reportes-page">
      <div className="reportes-header">
        <h1>Reportes</h1>
        <p>{report.month} • Resumen del mes</p>
      </div>
      <div className="kpi-row">
        <KpiCard label="VENTAS DEL MES" value="$38,500" subtext="250 ventas" />
        <KpiCard label="GANANCIA" value="$15,400" subtext="40% del total" />
        <KpiCard label="TICKET PROMEDIO" value="$154" subtext="Por venta" />
        <KpiCard label="MEJOR CATEGORÍA" value="Oficina" subtext="$10,800" />
      </div>
      <div className="report-row">
        <CategoryBars data={salesByCategory} />
        <PaymentBreakdown data={paymentMethods} total={report.totalSales} />
      </div>
      <div className="report-conclusion">
        <h3>Conclusión del mes</h3>
        <p>{report.conclusion}</p>
      </div>
    </div>
  );
};

export default Reportes;
