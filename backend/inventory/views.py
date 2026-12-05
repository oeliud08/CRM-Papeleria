"""API de productos (JSON simple, sin librerías extra).

React pide los datos con fetch y Django contesta con JSON.
"""

import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db.models import ProtectedError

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

@csrf_exempt
def product_list(request):
    """GET /api/products/ — lista productos, con filtros opcionales.

    ?search=pluma  -> busca por nombre
    ?category=Arte -> filtra por categoría
    """
    if request.method == "GET":
        products = Product.objects.all().order_by("name")

        search = request.GET.get("search")
        if search:
            products = products.filter(name__icontains=search)

        category = request.GET.get("category")
        if category:
            products = products.filter(category=category)

        return JsonResponse([product_to_dict(p) for p in products], safe=False)
    
    if request.method == "POST":
        try:
            body = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error" : "El cuerpo no es un JSON válido"}, status=400)
             
        name = str(body.get("name", "")).strip()
        category = str(body.get("category", "")).strip()
        
        if not name:
            return JsonResponse({"error": "El nombre es obligatorio"}, status=400)

        if category not in ["Cuadernos", "Escritura", "Arte", "Mochilas", "Oficina"]:
            return JsonResponse({"error": "Categoría no válida"}, status=400)

        try:
            price = float(body.get("price", 0))
            cost = float(body.get("cost", 0))
            stock = int(body.get("stock", 0))
        except (TypeError, ValueError):
            return JsonResponse({"error": "Precio, costo y stock deben ser números"}, status=400)

        if price < 0 or cost < 0 or stock < 0:
            return JsonResponse({"error": "Precio, costo y stock no pueden ser negativos"}, status=400)

        product = Product.objects.create(
            name=name,
            category=category,
            price=price,
            cost=cost,
            stock=stock,
        )
        return JsonResponse(product_to_dict(product), status=201)

    return JsonResponse({"error": "Método no permitido"}, status=405)


@csrf_exempt
def product_detail(request, product_id):
    """GET /api/products/<id>/ — un solo producto.
    DELETE /api/products/<id>/ — elimina el producto.
    """
    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return JsonResponse({"error": "Producto no encontrado"}, status=404)

    if request.method == "GET":
        return JsonResponse(product_to_dict(product))

    if request.method == "DELETE":
        try:
            product.delete()
        except ProtectedError:
            return JsonResponse(
                {"error": "No se puede eliminar: el producto ya tiene ventas registradas"},
                status=400,
            )
        return JsonResponse({"message": "Producto eliminado"}, status=200)

    return JsonResponse({"error": "Método no permitido"}, status=405)
