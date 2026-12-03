import { kpis, weeklySales, topProducts, lowStock } from '../services/dashboard';
import KpiCard from '../components/dashboard/KpiCard';
import './Panel.css';
import SalesChart from '../components/dashboard/SalesChart';
import TopProducts from '../components/dashboard/TopProducts';
import LowStockTable from '../components/dashboard/LowStockTable';

const Panel = ({ onNewSale }) => {
  return (
    <div className="panel-page">
      <div className="panel-header">
        <div>
          <h1>Panel</h1>
          <p>Martes 1 de diciembre de 2026 • Resumen de tu papelería</p>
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
          />
        ))}
      </div>
      <div className="panel-row">
        <SalesChart data={weeklySales} />
        <TopProducts products={topProducts} />
      </div>
      <LowStockTable products={lowStock} />
    </div>
  );
};

export default Panel;
