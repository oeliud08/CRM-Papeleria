# CRM Papelería — Backend (el cerebro)

Django + SQLite. Aquí viven las reglas: el stock baja solo al cobrar,
el login con PIN y los números del Panel y los Reportes.

## Cómo correrlo en local

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac / Linux
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py crear_usuarios
python manage.py runserver
```

- Panel de admin: http://127.0.0.1:8000/admin/ (usuario `dueno`)
- API de productos: http://127.0.0.1:8000/api/products/

## API (JSON)

| Método | Dirección | Qué hace |
| ------ | --------- | -------- |
| GET | `/api/products/` | Lista productos (`?search=` y `?category=` opcionales) |
| GET | `/api/products/<id>/` | Un producto |
| GET | `/api/customers/` | Lista clientes |
| POST | `/api/customers/` | Crea un cliente |
| GET | `/api/sales/` | Historial de ventas |
| POST | `/api/sales/create/` | Cobra una venta y baja el stock |
| GET | `/api/dashboard/` | Números del Panel |
| GET | `/api/reports/` | Números de Reportes del mes |
| POST | `/api/login/` | Entra con usuario + PIN |

## Usuarios iniciales

- `dueno` — PIN `1234` (puede todo)
- `empleado` — PIN `1111` (solo vender)

Cámbialos en el admin antes de usar el sistema de verdad.

## Dos notas honestas

1. **Los PINs se guardan en texto plano en esta primera versión.**
   Es un equipo local de mostrador, pero hay que pasarlos a hash
   antes de exponer el backend a internet.
2. **SECRET_KEY es un valor de desarrollo.** Hay que cambiarlo antes
   de cualquier uso en producción.

## Para el cliente (sin terminal)

Doble clic en `start.bat` en la carpeta del proyecto. Eso aplica las
migraciones y prende el backend y la tienda. La primera vez, la página
de login pide los PINs del dueño y del empleado y crea el catálogo
inicial; después se entra con el PIN como siempre.

El comando `crear_usuarios` sigue existiendo para programadores, pero
ya no hace falta para la configuración inicial.
