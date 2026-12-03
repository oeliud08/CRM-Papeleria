@echo off
REM Papelería CRM — doble clic para prender todo.
REM Prepara la base de datos y prende el backend y la tienda.

echo Preparando la base de datos...
cd /d "%~dp0backend"
if not exist venv\Scripts\activate python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate

echo Prendiendo el backend...
start "CRM Backend" cmd /k "venv\Scripts\activate && python manage.py runserver"

echo Prendiendo la tienda...
cd /d "%~dp0frontend"
if not exist node_modules npm install
start "CRM Frontend" cmd /k "npm run dev"

echo Abre http://localhost:5173 en tu navegador
pause
