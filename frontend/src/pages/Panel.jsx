import { useState, useEffect } from "react";
import {
  getDashboard,
  getProducts,
  getSales,
  getCajaHoy,
} from "../services/api";
import KpiCard from "../components/dashboard/KpiCard";
import "./Panel.css";
import SalesChart from "../components/dashboard/SalesChart";
import TopProducts from "../components/dashboard/TopProducts";
import LowStockTable from "../components/dashboard/LowStockTable";
import SalesHistory from "../components/dashboard/SalesHistory";
import CajaModal from "../components/dashboard/CajaModal";
import RestockModal from "../components/dashboard/RestockModal";

const DAY_NAMES = {
  Mon: "Lun",
  Tue: "Mar",
  Wed: "Mié",
  Thu: "Jue",
  Fri: "Vie",
  Sat: "Sáb",
  Sun: "Dom",
};

const DAYS = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];
const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const money = (n) => `$${Number(n).toLocaleString("es-MX")}`;

const Panel = ({ onNewSale, user }) => {
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [caja, setCaja] = useState(null);
  const [showCaja, setShowCaja] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [restockProduct, setRestockProduct] = useState(null);

  useEffect(() => {
    Promise.all([getDashboard(), getProducts(), getSales(), getCajaHoy()])
      .then(([dash, prods, salesData, cajaData]) => {
        setDashboard(dash);
        setProducts(prods);
        setSales(salesData);
        setCaja(cajaData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="panel-page">
        <p>Cargando...</p>
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="panel-page">
        <p className="error-message">
          {error || "No se pudo cargar el panel."}
        </p>
      </div>
    );
  }

  const kpis = [
    {
      id: 1,
      label: "VENTAS HOY",
      value: money(dashboard.ventas_hoy.total),
      subtext: `${dashboard.ventas_hoy.count} ventas`,
    },
    {
      id: 2,
      label: "DINERO EN CAJA",
      value: money(dashboard.dinero_en_caja),
      subtext: "Fondo + efectivo",
      onEdit: user?.role === "dueno" ? () => setShowCaja(true) : null,
    },
    {
      id: 3,
      label: "FIADO HOY",
      value: money(dashboard.fiado_hoy || 0),
      subtext: "Por cobrar",
    },
    {
      id: 4,
      label: "TICKET PROMEDIO",
      value: money(dashboard.ticket_promedio),
      subtext: "Por venta",
    },
    {
      id: 5,
      label: "STOCK BAJO",
      value: `${dashboard.stock_bajo.length} productos`,
      subtext: "¡Reponer pronto!",
      alert: true,
    },
  ];

  const weeklySales = dashboard.ventas_semana.map((d) => ({
    day: DAY_NAMES[d.day] || d.day,
    sales: d.total,
  }));

  const topProducts = dashboard.top_productos.map((t, i) => {
    const p = products.find((pr) => pr.name === t.name);
    return {
      id: p ? p.id : `top-${i}`,
      name: t.name,
      soldText: `${t.vendidos} vendidos`,
      total: p ? t.vendidos * p.price : 0,
    };
  });

  const now = new Date();
  const subtitle = `${DAYS[now.getDay()]} ${now.getDate()} de ${MONTHS[now.getMonth()]} de ${now.getFullYear()} • Resumen de tu papelería`;

  return (
    <div className="panel-page">
      <div className="panel-header">
        <div>
          <h1>Panel</h1>
          <p>{subtitle}</p>
        </div>
        <button className="new-sale-button" onClick={onNewSale}>
          + Nueva venta
        </button>
      </div>
      <div className="kpi-row">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            subtext={kpi.subtext}
            alert={kpi.alert}
            onEdit={kpi.onEdit}
          />
        ))}
      </div>
      <div className="panel-row">
        <SalesChart data={weeklySales} />
        <TopProducts products={topProducts} />
      </div>
      <LowStockTable
        products={dashboard.stock_bajo}
        onRestock={setRestockProduct}
      />
      <SalesHistory sales={sales} />
      {showCaja && caja && (
        <CajaModal
          caja={caja}
          onClose={() => setShowCaja(false)}
          onUpdated={(nuevaCaja) => {
            setCaja(nuevaCaja);
            getDashboard()
              .then(setDashboard)
              .catch(() => {});
          }}
        />
      )}
      {restockProduct && (
        <RestockModal
          product={restockProduct}
          onClose={() => setRestockProduct(null)}
          onRestocked={() => {
            getDashboard()
              .then(setDashboard)
              .catch(() => {});
          }}
        />
      )}
    </div>
  );
};

export default Panel;
