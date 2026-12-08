"""Permiso simple entre dominios (CORS) para el frontend en Render.

Sin librerías extra: solo agrega los encabezados que el navegador pide
cuando el frontend y el backend viven en dominios distintos.
"""

import os


class CorsMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.allowed_origin = os.environ.get("CORS_ALLOWED_ORIGIN", "")

    def __call__(self, request):
        origin = request.headers.get("Origin", "")
        if request.method == "OPTIONS" and origin == self.allowed_origin:
            from django.http import HttpResponse

            response = HttpResponse()
        else:
            response = self.get_response(request)
        if self.allowed_origin and origin == self.allowed_origin:
            response["Access-Control-Allow-Origin"] = origin
            response["Access-Control-Allow-Credentials"] = "true"
            response["Access-Control-Allow-Headers"] = "Content-Type"
            response["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
        return response