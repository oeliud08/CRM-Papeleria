const SalesChart = ({ data }) => {
  const maxSales = Math.max(...data.map((d) => d.sales))

  return (
    <div className="sales-chart">
      <h1>Ventas de la semana</h1>
      <div className="chart-bars">
        {data.map((d) => (
          <div key={d.day} className="chart-column">
            <span className="chart-value">${d.sales}</span>
            <div className="chart-bar-wrap">
              <div
                className="chart-bar"
                style={{ height: `${(d.sales / maxSales) * 100}%` }}
              />
            </div>
            <span className="chart-day">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SalesChart