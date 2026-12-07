"""API de login con PIN (JSON simple)."""

import json

from django.contrib.auth.models import User
from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import login as auth_login
from .models import Profile, Papeleria
from django.contrib.auth import authenticate, login as auth_login, logout as auth_logout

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
    """POST /api/setup/ — Crea al dueño y al empleado con sus PINs.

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

    return JsonResponse({"username": "dueno", "role": "dueno"})
# Account Register
@csrf_exempt
def account_register(request):
    """POST /api/account/register/ — crea una papelería nueva.

    Cuerpo: {"email": "...", "password": "...", "papeleria_name": "...",
             "dueno_pin": "1234", "empleado_pin": "1111"}
    Crea el dueño con su correo y contraseña con hash, su papelería,
    y el empleado con su PIN. Deja al dueño logueado con sesión.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "El cuerpo no es JSON válido"}, status=400)

    email = str(body.get("email", "")).strip().lower()
    password = str(body.get("password", ""))
    papeleria_name = str(body.get("papeleria_name", "")).strip()
    dueno_pin = str(body.get("dueno_pin", "")).strip()
    empleado_pin = str(body.get("empleado_pin", "")).strip()

    if not email or "@" not in email:
        return JsonResponse({"error": "Correo no válido"}, status=400)
    if len(password) < 8:
        return JsonResponse({"error": "La contraseña debe tener 8 caracteres o más"}, status=400)
    if not papeleria_name:
        return JsonResponse({"error": "Falta el nombre de la papelería"}, status=400)
    if (
        len(dueno_pin) != 4 or not dueno_pin.isdigit()
        or len(empleado_pin) != 4 or not empleado_pin.isdigit()
    ):
        return JsonResponse({"error": "Los PINs deben tener 4 dígitos"}, status=400)
    if User.objects.filter(username=email).exists():
        return JsonResponse({"error": "Ese correo ya está registrado"}, status=400)

    with transaction.atomic():
        owner = User.objects.create_user(username=email, email=email, password=password)
        papeleria = Papeleria.objects.create(owner=owner, name=papeleria_name)
        Profile.objects.create(user=owner, pin=dueno_pin, role="dueno", papeleria=papeleria)

        empleado = User.objects.create_user(
            username=f"empleado_{papeleria.id}", password="papeleria123"
        )
        Profile.objects.create(
            user=empleado, pin=empleado_pin, role="empleado", papeleria=papeleria
        )

    auth_login(request, owner)
    return JsonResponse({"email": owner.email, "papeleria": papeleria.name})
# Account Login 
@csrf_exempt
def account_login(request):
    """POST /api/account/login/ — entra con correo + contraseña.

    Cuerpo: {"email": "...", "password": "..."}
    Si es correcto, crea la sesión de Django y devuelve el correo
    y el nombre de la papelería.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "El cuerpo no es JSON válido"}, status=400)

    email = str(body.get("email", "")).strip().lower()
    password = str(body.get("password", ""))
    user = authenticate(request, username=email, password=password)
    if user is None:
        return JsonResponse({"error": "Correo o contraseña incorrectos"}, status=400)

    auth_login(request, user)
    papeleria = getattr(user, "papeleria", None)
    return JsonResponse({
        "email": user.email,
        "papeleria": papeleria.name if papeleria else None,
    })


@csrf_exempt
def account_logout(request):
    """POST /api/account/logout/ — cierra la sesión de la cuenta."""
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)
    auth_logout(request)
    return JsonResponse({"ok": True})


def account_me(request):
    """GET /api/account/me/ — dice si hay una cuenta logueada."""
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)
    if not request.user.is_authenticated:
        return JsonResponse({"authenticated": False})
    papeleria = getattr(request.user, "papeleria", None)
    return JsonResponse({
        "authenticated": True,
        "email": request.user.email,
        "papeleria": papeleria.name if papeleria else None,
    })