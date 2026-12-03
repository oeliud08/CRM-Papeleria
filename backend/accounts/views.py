"""API de login con PIN (JSON simple)."""

import json
from decimal import Decimal

from django.contrib.auth.models import User
from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from inventory.models import Product

from .models import Profile


# Catálogo inicial de la papelería, tomado del diseño de Figma; el dueño
# puede cambiar precios y stock en el admin o en Inventario.
PRODUCTS = [
    {"name": "Cuaderno prof. 100 h.", "category": "Cuadernos", "price": 24, "cost": 14, "stock": 3},
    {"name": "Pluma azul punto fino", "category": "Escritura", "price": 10, "cost": 5, "stock": 5},
    {"name": "Colores 24 pzas", "category": "Arte", "price": 50, "cost": 28, "stock": 2},
    {"name": "Mochila escolar", "category": "Mochilas", "price": 250, "cost": 150, "stock": 4},
    {"name": "Lápiz HB No. 2", "category": "Escritura", "price": 6, "cost": 3, "stock": 20},
    {"name": "Borrador blanco", "category": "Escritura", "price": 8, "cost": 4, "stock": 20},
    {"name": "Pegamento en barra", "category": "Oficina", "price": 18, "cost": 10, "stock": 15},
    {"name": "Regla 30 cm", "category": "Oficina", "price": 15, "cost": 8, "stock": 15},
    {"name": "Tijeras escolares", "category": "Oficina", "price": 22, "cost": 12, "stock": 10},
    {"name": "Marcatextos amarillo", "category": "Escritura", "price": 14, "cost": 7, "stock": 15},
    {"name": "Folders carta (10 pzas)", "category": "Oficina", "price": 35, "cost": 20, "stock": 10},
    {"name": "Calculadora básica", "category": "Oficina", "price": 120, "cost": 70, "stock": 8},
    {"name": "Copias B/N", "category": "Oficina", "price": 1, "cost": 0.3, "stock": 500},
    {"name": "Copias a color", "category": "Oficina", "price": 3, "cost": 1.2, "stock": 200},
]


@csrf_exempt
def login_view(request):
    """POST /api/login/ — entra con usuario + PIN de 4 dígitos.

    Cuerpo: {"username": "dueno", "pin": "1234"}
    Respuesta: {"username": "dueno", "role": "dueno"}
    Si algo está mal: {"error": "..."} con status 400.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "El cuerpo no es JSON válido"}, status=400)

    username = str(body.get("username", "")).strip()
    pin = str(body.get("pin", "")).strip()

    if not username or not pin:
        return JsonResponse({"error": "Faltan usuario o PIN"}, status=400)

    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        return JsonResponse({"error": "Usuario no encontrado"}, status=400)

    profile = getattr(user, "profile", None)
    if not profile or profile.pin != pin:
        return JsonResponse({"error": "PIN incorrecto"}, status=400)

    return JsonResponse({"username": user.username, "role": profile.role})


def setup_status(request):
    """GET /api/setup-status/ — dice si falta la configuración inicial.

    True significa que todavía no existe ningún usuario, así que la app
    debe mostrar el formulario de configuración de primera vez.
    """
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)
    return JsonResponse({"setup_needed": not User.objects.exists()})


@csrf_exempt
def setup_view(request):
    """POST /api/setup/ — configuración de primera vez desde la página.

    Crea al dueño y al empleado con sus PINs y carga el catálogo inicial.
    Solo funciona si todavía no existe ningún usuario; si la papelería
    ya está configurada, se niega para que nadie pueda tomarla.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    # Guardia: si ya existe aunque sea un usuario, la papelería ya está
    # configurada y este endpoint no debe crear nada.
    if User.objects.exists():
        return JsonResponse({"error": "La papelería ya está configurada"}, status=400)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "El cuerpo no es JSON válido"}, status=400)

    dueno_pin = str(body.get("dueno_pin", "")).strip()
    empleado_pin = str(body.get("empleado_pin", "")).strip()

    if (
        len(dueno_pin) != 4
        or not dueno_pin.isdigit()
        or len(empleado_pin) != 4
        or not empleado_pin.isdigit()
    ):
        return JsonResponse({"error": "Los PINs deben tener 4 dígitos"}, status=400)

    with transaction.atomic():
        dueno = User.objects.create(username="dueno")
        dueno.set_password("papeleria123")
        dueno.is_staff = True
        dueno.is_superuser = True
        dueno.save()
        Profile.objects.create(user=dueno, pin=dueno_pin, role="dueno")

        empleado = User.objects.create(username="empleado")
        empleado.set_password("papeleria123")
        empleado.save()
        Profile.objects.create(user=empleado, pin=empleado_pin, role="empleado")

        if Product.objects.count() == 0:
            for p in PRODUCTS:
                Product.objects.create(
                    name=p["name"],
                    category=p["category"],
                    price=Decimal(str(p["price"])),
                    cost=Decimal(str(p["cost"])),
                    stock=p["stock"],
                )

    return JsonResponse({"username": "dueno", "role": "dueno"})
