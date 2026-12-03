const SalesChart = ({ data }) => {
  const maxSales = Math.max(...data.map((d) => d.sales), 1)
  const total = data.reduce((sum, d) => sum + d.sales, 0)

  return (
    <div className="sales-chart">
      <h3>Ventas de la semana</h3>
      <p className="chart-total">Total: ${total.toLocaleString("es-MX")} MXN</p>
      <div className="chart-bars">
        {data.map((d) => (
          <div key={d.day} className="chart-column">
            <div className="chart-bar-wrap">
              <div
                className={d.sales === maxSales ? "chart-bar max" : "chart-bar"}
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
