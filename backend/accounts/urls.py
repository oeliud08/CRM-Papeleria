from django.urls import path

from . import views

urlpatterns = [
    path("login/", views.login_view, name="login"),
    path("setup-status/", views.setup_status, name="setup-status"),
    path("setup/", views.setup_view, name="setup"),
]
