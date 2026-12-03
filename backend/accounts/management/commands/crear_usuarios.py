"""Comando: python manage.py crear_usuarios.

Crea los dos usuarios iniciales del mostrador (dueño y empleado)
con su PIN. Se puede correr varias veces sin duplicar nada.
"""

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand

from accounts.models import Profile


class Command(BaseCommand):
    help = "Crea los usuarios iniciales del mostrador (dueño y empleado) con su PIN."

    def handle(self, *args, **options):
        dueno, created = User.objects.get_or_create(username="dueno")
        if created:
            dueno.set_password("papeleria123")
            dueno.save()
        Profile.objects.get_or_create(
            user=dueno, defaults={"pin": "1234", "role": "dueno"}
        )

        empleado, created = User.objects.get_or_create(username="empleado")
        if created:
            empleado.set_password("papeleria123")
            empleado.save()
        Profile.objects.get_or_create(
            user=empleado, defaults={"pin": "1111", "role": "empleado"}
        )

        self.stdout.write(
            self.style.SUCCESS(
                "Usuarios listos: dueno (PIN 1234) y empleado (PIN 1111). "
                "Cambia los PINs en el admin."
            )
        )
