from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    """Cómo se ve la tabla de productos en el panel de admin."""

    list_display = ("name", "category", "price", "cost", "stock")
    list_filter = ("category",)
    search_fields = ("name", "barcode")
