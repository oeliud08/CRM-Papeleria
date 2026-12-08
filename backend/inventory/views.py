"""API de productos (JSON simple, sin librerías extra).

React pide los datos con fetch y Django contesta con JSON.
"""

import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db.models import ProtectedError
from accounts.views import require_account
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
def validate_product_data(body):
    """Valida los datos de un producto.

    Devuelve (datos, None) si todo está bien,
    o (None, mensaje_de_error) si algo falla.
    """
    name = str(body.get("name", "")).strip()
    category = str(body.get("category", "")).strip()
    
    if not name:
        return None, "El nombre es invalido"
    
    if category not in ["Cuadernos", "Escritura", "Arte", "Mochilas", "Oficina"]:
        return None, "Categoria invalida"
    
    try:
        price = float(body.get("price", 0))
        cost = float(body.get("cost", 0))
        stock= int(body.get("stock", 0))
    except (TypeError, ValueError):
        return None, "El precio, costo y stock deben ser numeros"
    
    if price < 0 or cost < 0 or stock < 0:
        return None, "Precio, costo o stock no pueden ser negativos o 0"
    
    return{
        "name": name,
        "category": category,
        "price": price,
        "cost": cost,
        "stock": stock
    }, None
    
@csrf_exempt
@require_account
def product_list(request):
    """GET /api/products/ — lista productos, con filtros opcionales.

    ?search=pluma  -> busca por nombre
    ?category=Arte -> filtra por categoría
    """
    if request.method == "GET":
        products = Product.objects.filter(papeleria=request.user.papeleria).order_by("name")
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
                return JsonResponse({"error": "El cuerpo no es un JSON válido"})
    
            data, error = validate_product_data(body)
            if error:
                return JsonResponse({"error": error}, status=400)
    
            product = Product.objects.create(papeleria=request.user.papeleria, **data)
            return JsonResponse(product_to_dict(product), status=201)

    return JsonResponse({"error": "Método no permitido"}, status=405)


@csrf_exempt
@require_account
def product_detail(request, product_id):
    """GET /api/products/<id>/ — un solo producto.
    PUT /api/products/<id>/ — actualiza el producto.
    DELETE /api/products/<id>/ — elimina el producto.
    """
    try:
        product = Product.objects.get(id=product_id, papeleria=request.user.papeleria)
    except Product.DoesNotExist:
        return JsonResponse({"error": "Producto no encontrado"}, status=404)

    if request.method == "GET":
        return JsonResponse(product_to_dict(product))
    # Here were goint to setup PUT mehtods refactorized
    if request.method == "PUT":
        try:
            body = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "El cuerpo no es un JSON válido"}, status=400)

        data, error = validate_product_data(body)
        if error:
            return JsonResponse({"error": error}, status=400)

        product.name = data["name"]
        product.category = data["category"]
        product.price = data["price"]
        product.cost = data["cost"]
        product.stock = data["stock"]
        product.save()
        return JsonResponse(product_to_dict(product), status=200)
            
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

@csrf_exempt
@require_account
def restock_product(request, product_id):
    """POST /api/products/<id>/restock/ {quantity} — suma stock al producto."""
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)
    try:
        product = Product.objects.get(id=product_id, papeleria=request.user.papeleria)
    except Product.DoesNotExist:
        return JsonResponse({"error": "Producto no encontrado"}, status=404)
    try:
        body = json.loads(request.body)
        quantity = int(body.get("quantity", 0))
    except Exception:
        return JsonResponse({"error": "Cantidad no válida"}, status=400)
    if quantity <= 0:
        return JsonResponse({"error": "La cantidad debe ser mayor a 0"}, status=400)
    product.stock = product.stock + quantity
    product.save()
    return JsonResponse(product_to_dict(product))