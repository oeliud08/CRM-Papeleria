"""Modelos de la app sales: clientes, ventas y renglones de venta."""

from django.contrib.auth.models import User
from django.db import models

from inventory.models import Product


class Customer(models.Model):
    """Un cliente frecuente de la papelería."""

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20, blank=True)
    fiado = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    papeleria = models.ForeignKey(
    "accounts.Papeleria", on_delete=models.CASCADE,
    null=True, blank=True, related_name="customers"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Sale(models.Model):
    """Una venta completa (un ticket cobrado en el mostrador)."""

    PAYMENT_METHODS = [
        ("efectivo", "Efectivo"),
        ("tarjeta", "Tarjeta"),
        ("transferencia", "Transferencia"),
        ("fiado", "Fiado"),
    ]

    # None = público en general (venta sin cliente registrado).
    customer = models.ForeignKey(
        Customer, on_delete=models.SET_NULL, null=True, blank=True
    )
    # Quién vendió, para el control de roles.
    seller = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True
    )
    papeleria = models.ForeignKey(
    "accounts.Papeleria", on_delete=models.CASCADE,
    null=True, blank=True, related_name="sales"
    )
    payment_method = models.CharField(
        max_length=20, choices=PAYMENT_METHODS, default="efectivo"
    )
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    received = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    fiado_cobrado = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Venta #{self.id} - ${self.total}"


class SaleItem(models.Model):
    """Un renglón de una venta: un producto, su cantidad y su precio."""

    sale = models.ForeignKey(
        Sale, on_delete=models.CASCADE, related_name="items"
    )
    # PROTECT: no se puede borrar un producto que ya tiene ventas.
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    quantity = models.PositiveIntegerField(default=1)
    # Precio al momento de la venta, por si el precio cambia después.
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.product.name} x{self.quantity}"

class CajaDia(models.Model):
    """Fondo inicial y corte de caja de un día, por papelería."""

    papeleria = models.ForeignKey(
        "accounts.Papeleria", on_delete=models.CASCADE,
        related_name="caja_dias"
    )
    fecha = models.DateField()
    fondo_inicial = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    contado = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    cerrado = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("papeleria", "fecha")

    def __str__(self):
        return f"Caja {self.papeleria} {self.fecha}"

class Abono(models.Model):
    """Un pago contra el fiado de un cliente."""

    PAYMENT_METHODS = [
        ("efectivo", "Efectivo"),
        ("tarjeta", "Tarjeta"),
        ("transferencia", "Transferencia"),
    ]

    customer = models.ForeignKey(
        Customer, on_delete=models.CASCADE, related_name="abonos"
    )
    papeleria = models.ForeignKey(
        "accounts.Papeleria", on_delete=models.CASCADE,
        null=True, blank=True, related_name="abonos"
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(
        max_length=20, choices=PAYMENT_METHODS, default="efectivo"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Abono ${self.amount} - {self.customer.name}"