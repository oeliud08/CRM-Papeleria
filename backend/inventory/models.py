"""Modelos de la app inventory.

Un modelo es una clase de Python que Django convierte en una tabla
de la base de datos: cada atributo es una columna y cada objeto
es una fila.
"""

from django.db import models


class Product(models.Model):
    """Un producto de la papelería (cuaderno, pluma, copias, etc.)."""

    # Categorías fijas del mostrador (las mismas del diseño en Figma).
    CATEGORIES = [
        ("Cuadernos", "Cuadernos"),
        ("Escritura", "Escritura"),
        ("Arte", "Arte"),
        ("Mochilas", "Mochilas"),
        ("Oficina", "Oficina"),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50, choices=CATEGORIES)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    cost = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    barcode = models.CharField(max_length=50, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    papeleria = models.ForeignKey(
    "accounts.Papeleria", on_delete=models.CASCADE,
    null=True, blank=True, related_name="products"
    )

    def __str__(self):
        return self.name
