"""Modelos de la app accounts: perfil con PIN y rol.

El PIN es el login del mostrador: usuario + 4 dígitos. En esta
primera versión el PIN se guarda en texto plano; es un equipo
local de mostrador, pero hay que pasarlo a hash antes de
exponerlo a internet.
"""

from django.contrib.auth.models import User
from django.db import models


class Profile(models.Model):
    """El perfil de un usuario: su PIN y su rol en la papelería."""

    ROLES = [
        ("dueno", "Dueño"),
        ("empleado", "Empleado"),
    ]

    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="profile"
    )
    pin = models.CharField(max_length=4)
    role = models.CharField(max_length=20, choices=ROLES, default="empleado")

    def __str__(self):
        return f"{self.user.username} ({self.get_role_display()})"
