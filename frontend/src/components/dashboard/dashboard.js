export const kpis = [
  { id: 1, label: "Ventas hoy", value: "$1,240", change: "+12%" },
  { id: 2, label: "Productos vendidos", value: "86", change: "+8%" },
  { id: 3, label: "Ticket promedio", value: "$42", change: "+3%" },
  { id: 4, label: "Productos con poco stock", value: "5", change: "-2" },
]

export const weeklySales = [
  { day: "Lun", sales: 320 },
  { day: "Mar", sales: 450 },
  { day: "Mié", sales: 280 },
  { day: "Jue", sales: 510 },
  { day: "Vie", sales: 680 },
  { day: "Sáb", sales: 920 },
  { day: "Dom", sales: 410 },
]

export const topProducts = [
  { id: 5, name: "Copias B/N", sold: 340, total: 340 },
  { id: 6, name: "Copias a color", sold: 120, total: 360 },
  { id: 1, name: "Cuaderno prof. 100 h.", sold: 45, total: 1080 },
  { id: 7, name: "Pluma azul", sold: 38, total: 304 },
]

export const lowStock = [
  { id: 2, name: "Mochila escolar", stock: 2 },
  { id: 8, name: "Colores 12 piezas", stock: 3 },
  { id: 3, name: "Pegamento en barra", stock: 5 },
]

export default { kpis, weeklySales, topProducts, lowStock }