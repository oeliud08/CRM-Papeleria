"""API de ventas, clientes, panel y reportes (JSON simple).

Regla central del CRM: el stock baja solo aquí, al cobrar, y todo
junto o nada (transaction.atomic): si algo falla, no se guarda nada.
"""

import json
from datetime import timedelta
from decimal import Decimal

from django.contrib.auth.models import User
from django.db import transaction
from django.db.models import Sum
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from accounts.views import require_account
from inventory.models import Product

from .models import Customer, Sale, SaleItem


def sale_to_dict(sale):
    """Convierte una venta (con sus renglones) a un diccionario JSON."""
    return {
        "id": sale.id,
        "customer": sale.customer.name if sale.customer else "Público en general",
        "seller": sale.seller.username if sale.seller else None,
        "payment_method": sale.payment_method,
        "total": float(sale.total),
        "received": float(sale.received),
        "change": float(sale.received - sale.total),
        "created_at": sale.created_at.isoformat(),
        "items": [
            {
                "product": item.product.name,
                "quantity": item.quantity,
                "price": float(item.price),
            }
            for item in sale.items.all()
        ],
    }


def customer_to_dict(customer):
    """Convierte un cliente a un diccionario JSON.

    El fiado es 0 por ahora: el hermano no vende fiado hoy.
    El campo existe para cuando se ocupe.
    """
    sales = Sale.objects.filter(customer=customer)
    last = sales.order_by("-created_at").first()
    total = sum(float(s.total) for s in sales)
    return {
        "id": customer.id,
        "name": customer.name,
        "phone": customer.phone,
        "last_purchase": last.created_at.date().isoformat() if last else None,
        "total": total,
        "fiado": 0,
    }


@csrf_exempt
@require_account
def customer_list(request):
    """GET /api/customers/ — lista clientes.
    POST /api/customers/ — crea un cliente: {"name": "...", "phone": "..."}.
    """
    if request.method == "GET":
        customers = Customer.objects.filter(papeleria=request.user.papeleria).order_by("name")
        return JsonResponse(
            [customer_to_dict(c) for c in customers], safe=False
        )

    if request.method == "POST":
        try:
            body = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse(
                {"error": "El cuerpo no es JSON válido"}, status=400
            )
        if not body.get("name"):
            return JsonResponse({"error": "Falta el nombre"}, status=400)
        customer = Customer.objects.create(
            name=body["name"], phone=body.get("phone", ""),
            papeleria=request.user.papeleria
            )
        
        return JsonResponse(customer_to_dict(customer), status=201)

    return JsonResponse({"error": "Método no permitido"}, status=405)

@require_account
def sale_list(request):
    """GET /api/sales/ — historial de ventas, de la más reciente a la más vieja."""
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)
    sales = Sale.objects.filter(papeleria=request.user.papeleria).order_by("-created_at")
    return JsonResponse([sale_to_dict(s) for s in sales], safe=False)


@csrf_exempt
@require_account
def create_sale(request):
    """POST /api/sales/create/ — cobra una venta y baja el stock.

    Cuerpo esperado:
    {
      "items": [{"product_id": 1, "quantity": 2}, ...],
      "payment_method": "efectivo",
      "received": 100,
      "customer_id": 3,      (opcional)
      "seller": "dueno"      (opcional)
    }

    El stock baja solo aquí, al cobrar, y todo junto o nada:
    primero se revisa TODO (que el producto exista, que la cantidad
    sea válida y que haya stock), y solo después se guarda la venta
    dentro de transaction.atomic().
    """
    if request.method != "POST":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    try:
        body = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "El cuerpo no es JSON válido"}, status=400)

    items = body.get("items")
    if not items or not isinstance(items, list):
        return JsonResponse(
            {"error": "La venta no tiene productos"}, status=400
        )

    payment_method = body.get("payment_method", "efectivo")
    received = Decimal(str(body.get("received", 0)))
    customer_id = body.get("customer_id")
    seller_username = body.get("seller")

    # Paso 1: revisar TODO antes de tocar la base de datos.
    checked_items = []
    for item in items:
        product_id = item.get("product_id")
        try:
            product = Product.objects.get(id=product_id, papeleria=request.user.papeleria)  
        except Product.DoesNotExist:
            return JsonResponse(
                {"error": f"Producto {product_id} no encontrado"}, status=404
            )
        quantity = item.get("quantity", 0)
        if quantity <= 0:
            return JsonResponse(
                {"error": "La cantidad debe ser mayor a 0"}, status=400
            )
        if product.stock < quantity:
            return JsonResponse(
                {
                    "error": (
                        f"No hay suficiente stock de {product.name} "
                        f"(quedan {product.stock})"
                    )
                },
                status=400,
            )
        checked_items.append((product, quantity))

    # Paso 2: todo está bien, guardar la venta y bajar el stock.
    with transaction.atomic():
        customer = None
        if customer_id:
            customer = Customer.objects.filter(id=customer_id, papeleria=request.user.papeleria).first()

        seller = None
        if seller_username:
            seller = User.objects.filter(username=seller_username).first()

        sale = Sale.objects.create(
            customer=customer,
            seller=seller,
            payment_method=payment_method,
            received=received,
            total=0,
            papeleria=request.user.papeleria,
        )   

        total = Decimal("0")
        for product, quantity in checked_items:
            line_total = product.price * quantity
            SaleItem.objects.create(
                sale=sale,
                product=product,
                quantity=quantity,
                price=product.price,
            )
            product.stock -= quantity
            product.save()
            total += line_total

        sale.total = total
        sale.save()

    return JsonResponse(sale_to_dict(sale), status=201)

@require_account
def dashboard(request):
    """GET /api/dashboard/ — los números de la pantalla Panel."""
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    today = timezone.now().date()

    ventas_hoy = Sale.objects.filter(papeleria=request.user.papeleria, created_at__date=today)
    total_hoy = sum(float(s.total) for s in ventas_hoy)
    count_hoy = ventas_hoy.count()
    ticket = round(total_hoy / count_hoy, 2) if count_hoy else 0

    stock_bajo = [
        {
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "stock": p.stock,
            "price": float(p.price),
        }
        for p in Product.objects.filter(papeleria=request.user.papeleria, stock__lte=5).order_by("stock")
    ]

    # Ventas de los últimos 7 días, del más viejo al día de hoy.
    ventas_semana = []
    for i in range(6, -1, -1):
        day = today - timedelta(days=i)
        day_sales = Sale.objects.filter(papeleria=request.user.papeleria, created_at__date=day)
        ventas_semana.append(
            {
                "day": day.strftime("%a"),
                "total": sum(float(s.total) for s in day_sales),
            }
        )

    # Los 4 productos más vendidos de todos los tiempos.
    top = (
        SaleItem.objects.filter(sale__papeleria=request.user.papeleria).values("product__name")
        .annotate(vendidos=Sum("quantity"))
        .order_by("-vendidos")[:4]
    )
    top_list = [
        {"name": t["product__name"], "vendidos": t["vendidos"]} for t in top
    ]

    return JsonResponse(
        {
            "ventas_hoy": {"total": total_hoy, "count": count_hoy},
            "dinero_en_caja": total_hoy,
            "ticket_promedio": ticket,
            "stock_bajo": stock_bajo,
            "ventas_semana": ventas_semana,
            "top_productos": top_list,
        }
    )

@require_account
def reports(request):
    """GET /api/reports/ — los números de la pantalla Reportes del mes actual."""
    if request.method != "GET":
        return JsonResponse({"error": "Método no permitido"}, status=405)

    now = timezone.now()
    ventas_mes = Sale.objects.filter(
        papeleria=request.user.papeleria,
        created_at__year=now.year, created_at__month=now.month
    )
    total_mes = sum(float(s.total) for s in ventas_mes)
    count_mes = ventas_mes.count()
    ticket = round(total_mes / count_mes, 2) if count_mes else 0

    ganancia = 0
    por_categoria = {}
    por_pago = {}
    for sale in ventas_mes:
        por_pago[sale.payment_method] = por_pago.get(
            sale.payment_method, 0
        ) + float(sale.total)
        for item in sale.items.all():
            # Ganancia = (precio de venta - costo) x cantidad.
            ganancia += float(item.price - item.product.cost) * item.quantity
            por_categoria[item.product.category] = por_categoria.get(
                item.product.category, 0
            ) + float(item.price) * item.quantity

    return JsonResponse(
        {
            "month": now.strftime("%B %Y"),
            "total_ventas": total_mes,
            "ganancia": round(ganancia, 2),
            "ticket_promedio": ticket,
            "ventas": count_mes,
            "ventas_por_categoria": [
                {"category": k, "sales": round(v, 2)}
                for k, v in por_categoria.items()
            ],
            "pagos": [
                {"method": k, "amount": round(v, 2)}
                for k, v in por_pago.items()
            ],
        }
    )
