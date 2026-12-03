import {kpis, weeklySales} from '../services/dashboard';
import KpiCard from '../components/dashboard/KpiCard';
import './Panel.css';
import SalesChart from '../components/dashboard/SalesChart';


const Panel = () => {
  return (
    <div className="panel-page">
        <h1>Panel de control</h1>
        <div className="kpi-row">
        {kpis.map((kpi) => (
            <KpiCard 
                key={kpi.id}
                label={kpi.label}
                value={kpi.value}
                change={kpi.change}
            />
        ))}
        </div>
        <SalesChart data={weeklySales} />
    </div>
  )
}

export default Panel