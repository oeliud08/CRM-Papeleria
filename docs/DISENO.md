# CRM Papelería — Diseño UI/UX

Diseño aprobado por Eliud el 1 de diciembre de 2026.

**Ver el diseño en Figma:**
https://www.figma.com/design/8i1W7uIbpDnbUijlcXVBu9

## Qué es

Sistema web para controlar las ventas y el inventario de una papelería.
Se abre en la computadora del mostrador, sin instalar nada.

- **Backend:** Django (Python) + SQLite
- **Frontend:** React (página web)
- **Dato real:** lo que más se vende son las copias.
- **Equipo:** computadora en el mostrador (diseño de escritorio, no de teléfono).

## Pantallas (6)

1. **Ventas (punto de venta) — pantalla principal.**
   Cobrar es en 3 toques: buscar el producto, poner la cantidad y cobrar.
   El stock baja solo al cobrar. Efectivo, tarjeta y transferencia,
   con calculadora de cambio. Incluye Copias B/N y Copias a color.
2. **Panel.** Ventas de hoy, dinero en caja, ticket promedio,
   ventas de la semana, lo más vendido y alertas de stock bajo.
3. **Inventario.** Lista de productos con precio, costo y stock,
   búsqueda por nombre o código, categorías
   (Cuadernos, Escritura, Arte, Mochilas, Oficina) y botón de editar.
4. **Clientes.** Clientes frecuentes, última compra y fiado por cobrar
   (el fiado está incluido por si algún día se ocupa; hoy no se vende fiado).
5. **Reportes.** Ventas del mes, ganancia, ventas por categoría,
   cómo pagan los clientes y una conclusión escrita del mes.
6. **Inicio de sesión.** Se entra con usuario y PIN de 4 dígitos.

## Usuarios y permisos

- **Master / Dueño:** puede todo — cambiar precios y costos, inventario,
  reportes, dinero en caja, fiado, crear usuarios y PINs.
- **Empleado:** solo puede vender — cobrar en el punto de venta, buscar
  productos y ver stock. No cambia precios ni costos, y no ve reportes,
  caja ni inventario. Cada venta queda registrada con quién la hizo.

## Tokens de diseño

- **Fondo papel:** `#FAF7F2` · **Tinta:** `#1C2638` · **Gris:** `#707A8F`
- **Teal (principal):** `#0A8C80` · **Teal oscuro:** `#086B63`
- **Ámbar (acentos / cobrar):** `#F29E0D`
- **Rojo (stock bajo):** `#D92929` · **Verde (ok):** `#148C54`
- **Línea / bordes:** `#E6E3DB`
- **Fondos suaves:** teal `#EBF7F5`, ámbar `#FFF5E0`,
  rojo `#FCEBEB`, verde `#E8F7ED`
- **Tipografía:** Inter (Regular, Medium, Semi Bold, Bold)
- **Layout:** escritorio 1440×900, menú lateral de 240 px,
  botones grandes (44–56 px) para usar parado en el mostrador.
- **Vibe:** limpio, colorido pero no infantil. Papelería: papel, color, orden.

## Datos de muestra

Los precios y montos del diseño son de muestra, no reales.
Falta confirmar el precio real de la copia B/N y de la copia a color.

## Qué sigue (orden de construcción)

1. Paso 1.1 — Proyecto Django + app `inventory` + modelo `Product` + admin.
2. Paso 1.2 — Modelos `Customer`, `Sale` y `SaleItem` + admin.
3. Paso 2 — Login con PIN y roles Master / Empleado.
4. Paso 3 — React: pantalla Ventas (POS).
5. Paso 4 — React: Panel, Inventario, Clientes y Reportes.
