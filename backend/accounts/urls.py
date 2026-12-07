from django.urls import path

from . import views

urlpatterns = [
    path("login/", views.login_view, name="login"),
    path("setup-status/", views.setup_status, name="setup-status"),
    path("setup/", views.setup_view, name="setup"),
    path("account/register/", views.account_register, name="account-register"),
    path("account/login/", views.account_login, name="account-login"),
    path("account/logout/", views.account_logout, name="account-logout"),
    path("account/me/", views.account_me, name="account-me"),
]
