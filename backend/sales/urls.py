from django.urls import path

from . import views

urlpatterns = [
    path("customers/", views.customer_list, name="customer-list"),
    path("sales/", views.sale_list, name="sale-list"),
    path("sales/create/", views.create_sale, name="sale-create"),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("reports/", views.reports, name="reports"),
    path("caja/hoy/", views.caja_hoy, name="caja-hoy"),
    path("caja/fondo/", views.set_fondo, name="caja-fondo"),
    path("caja/corte/", views.hacer_corte, name="caja-corte"),
    path("customers/<int:customer_id>/cobrar/", views.cobrar_fiado, name="customer-cobrar"),
    path("customers/<int:customer_id>/sales/", views.customer_sales, name="customer-sales"),
]
