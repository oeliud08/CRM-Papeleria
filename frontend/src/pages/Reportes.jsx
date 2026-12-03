import { useState, useEffect } from "react";
import { getReports } from "../services/api";
import KpiCard from "../components/dashboard/KpiCard";
import CategoryBars from "../components/reports/CategoryBars";
import PaymentBreakdown from "../components/reports/PaymentBreakdown";
import "./Reportes.css";

const PAYMENT_NAMES = {
  efectivo: "Efectivo",
  tarjeta: "Tarjeta",
  transferencia: "Transferencia",
};

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const Reportes = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getReports()
      .then(setReport)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="reportes-page">
        <p>Cargando...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="reportes-page">
        <p className="error-message">{error || "No se pudo cargar el reporte."}</p>
      </div>
    );
  }

  const bestCategory = [...report.ventas_por_categoria].sort((a, b) => b.sales - a.sales)[0];
  const bestCategoryName = bestCategory ? bestCategory.category : "—";
  const bestCategorySales = bestCategory ? bestCategory.sales : 0;

  const favoritePayment = [...report.pagos].sort((a, b) => b.amount - a.amount)[0];
  const favoritePaymentName = favoritePayment
    ? PAYMENT_NAMES[favoritePayment.method] || favoritePayment.method
    : "—";

  const conclusion =
    report.ventas === 0
      ? "Todavía no hay ventas este mes."
      : `Este mes se vendió ${money(report.total_ventas)} con una ganancia de ${money(report.ganancia)}. La categoría que más vende es ${bestCategoryName} y el método de pago favorito es ${favoritePaymentName}.`;

  const now = new Date();
  const monthLabel = `${MONTHS[now.getMonth()]} de ${now.getFullYear()}`;
  const monthTitle = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  return (
    <div className="reportes-page">
      <div className="reportes-header">
        <h1>Reportes</h1>
        <p>{monthTitle} • Resumen del mes</p>
      </div>
      <div className="kpi-row">
        <KpiCard label="VENTAS DEL MES" value={money(report.total_ventas)} subtext={`${report.ventas} ventas`} />
        <KpiCard label="GANANCIA" value={money(report.ganancia)} subtext={report.total_ventas ? `${Math.round((report.ganancia / report.total_ventas) * 100)}% del total` : "Sin ventas"} />
        <KpiCard label="TICKET PROMEDIO" value={money(report.ticket_promedio)} subtext="Por venta" />
        <KpiCard label="MEJOR CATEGORÍA" value={bestCategoryName} subtext={money(bestCategorySales)} />
      </div>
      <div className="report-row">
        <CategoryBars data={report.ventas_por_categoria} />
        <PaymentBreakdown
          data={report.pagos.map((p) => ({ ...p, method: PAYMENT_NAMES[p.method] || p.method }))}
          total={report.total_ventas}
        />
      </div>
      <div className="report-conclusion">
        <h3>Conclusión del mes</h3>
        <p>{conclusion}</p>
      </div>
    </div>
  );
};

export default Reportes;
