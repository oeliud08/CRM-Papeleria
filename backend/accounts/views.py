"""API de login con PIN (JSON simple)."""

import json

from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt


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
