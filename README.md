# CRM Papelería

Sistema web para controlar las ventas y el inventario de una papelería.

**Diseño UI/UX en Figma:**
https://www.figma.com/design/8i1W7uIbpDnbUijlcXVBu9

**Documento de diseño:** [`docs/DISENO.md`](docs/DISENO.md)

## Qué hace

- **Ventas:** punto de venta rápido — buscar producto, cantidad, cobrar.
  El stock baja solo al cobrar. Efectivo, tarjeta y transferencia,
  con calculadora de cambio.
- **Panel:** ventas de hoy, dinero en caja, ticket promedio
  y alertas de stock bajo.
- **Inventario:** productos con precio, costo y stock, búsqueda por nombre
  o código, y categorías (cuadernos, escritura, arte, mochilas, oficina).
- **Clientes:** clientes frecuentes y fiado por cobrar.
- **Reportes:** lo más vendido, ganancia, ventas por categoría
  y cómo pagan los clientes.

## Usuarios

- **Master / Dueño:** puede todo — cambiar precios y costos, inventario,
  reportes, dinero en caja, fiado, crear usuarios y PINs.
- **Empleado:** solo puede vender. No cambia precios ni costos,
  y no ve reportes, caja ni inventario.
- Entrada con usuario y PIN de 4 dígitos. Cada venta queda registrada
  con quién la hizo.

## Stack

- **Backend:** Django (Python) + SQLite
- **Frontend:** React (página web)
- **Diseño:** Figma

## Estado

- ✅ Diseño UI/UX aprobado — 6 pantallas en Figma.
- 🔨 Código en construcción — Paso 1.1: proyecto Django + app `inventory`
  + modelo `Product` + admin.

## Estructura (planeada)

```text
crm-papeleria/
├── backend/        # Django + SQLite
├── frontend/       # React + Vite
└── docs/
    └── DISENO.md   # Documento de diseño
```

## Cómo correrlo

Para usar la papelería: doble clic en `start.bat` y abre
http://localhost:5173. La primera vez, la página pide los PINs del
dueño y del empleado. Para programadores: los comandos manuales están
en `backend/README.md`.
