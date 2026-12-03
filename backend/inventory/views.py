"""API de productos (JSON simple, sin librerías extra).

React pide los datos con fetch y Django contesta con JSON.
"""

import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Product


def product_to_dict(product):
    """Convierte un producto a un diccionario listo para JSON."""
    return {
        "id": product.id,
        "name": product.name,
        "category": product.category,
        "price": float(product.price),
        "cost": float(product.cost),
        "stock": product.stock,
        "barcode": product.barcode,
    }


def product_list(request):
    """GET /api/products/ — lista productos, con filtros opcionales.

    ?search=pluma  -> busca por nombre
    ?category=Arte -> filtra por categoría
    """
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    products = Product.objects.all().order_by("name")

    search = request.GET.get("search")
    if search:
        products = products.filter(name__icontains=search)

    category = request.GET.get("category")
    if category:
        products = products.filter(category=category)

    return JsonResponse([product_to_dict(p) for p in products], safe=False)


def product_detail(request, product_id):
    """GET /api/products/<id>/ — un solo producto."""
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return JsonResponse({"error": "Producto no encontrado"}, status=404)

    return JsonResponse(product_to_dict(product))
