import {kpis, weeklySales} from '../components/dashboard/dashboard';
import KpiCard from '../components/dashboard/KpiCard';
import './Panel.css';
import SalesChart from '../components/dashboard/SalesChart';


const Panel = () => {
  return (
    <div className="panel-page">
        <h1>Panel de control</h1>
        <div className="kpi-row">
        {kpis.map((kpis) => (
            <KpiCard 
                key={kpis.id}
                label={kpis.label}
                value={kpis.value}
                change={kpis.change}
            />
        ))}
        <SalesChart data={weeklySales} />
        </div>
    </div>
  )
}

export default Panel