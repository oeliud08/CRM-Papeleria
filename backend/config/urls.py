"""Direcciones del proyecto: admin + API del CRM."""

from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("inventory.urls")),
    path("api/", include("sales.urls")),
    path("api/", include("accounts.urls")),
]
