const CategoryBars = ({ data }) => {
  const maxSales = Math.max(...data.map((d) => d.sales));

  return (
    <div className="category-bars">
      <h3>Ventas por categoría</h3>
      {data.map((item) => (
        <div key={item.category} className="bar-row">
          <span className="bar-label">{item.category}</span>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${(item.sales / maxSales) * 100}%` }}
            />
          </div>
          <span className="bar-value">${item.sales.toLocaleString("es-MX")}</span>
        </div>
      ))}
    </div>
  );
};

export default CategoryBars;
