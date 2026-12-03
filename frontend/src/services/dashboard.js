export const kpis = [
  { id: 1, label: "VENTAS HOY", value: "$1,845", subtext: "12 ventas" },
  { id: 2, label: "DINERO EN CAJA", value: "$2,310", subtext: "Efectivo + tarjeta" },
  { id: 3, label: "TICKET PROMEDIO", value: "$154", subtext: "Por venta" },
  { id: 4, label: "STOCK BAJO", value: "6 productos", subtext: "¡Reponer pronto!", alert: true },
]

export const weeklySales = [
  { day: "Lun", sales: 900 },
  { day: "Mar", sales: 1200 },
  { day: "Mié", sales: 1050 },
  { day: "Jue", sales: 1400 },
  { day: "Vie", sales: 1680 },
  { day: "Sáb", sales: 1950 },
  { day: "Dom", sales: 1300 },
]

export const topProducts = [
  { id: 5, name: "Copias B/N", soldText: "340 vendidas", total: 340 },
  { id: 1, name: "Cuaderno profesional 100 hojas", soldText: "48 vendidos", total: 1152 },
  { id: 7, name: "Pluma azul punto fino", soldText: "62 vendidos", total: 620 },
  { id: 8, name: "Colores de madera 24 pzas", soldText: "21 vendidos", total: 1050 },
]

export const lowStock = [
  { id: 1, name: "Cuaderno profesional 100 hojas", category: "Cuadernos", stock: 3, price: 24 },
  { id: 7, name: "Pluma azul punto fino", category: "Escritura", stock: 5, price: 10 },
  { id: 8, name: "Colores de madera 24 pzas", category: "Arte", stock: 2, price: 50 },
  { id: 4, name: "Mochila escolar azul", category: "Mochilas", stock: 4, price: 250 },
]

export default { kpis, weeklySales, topProducts, lowStock }
