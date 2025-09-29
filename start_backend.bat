@echo off
echo 🏥 Iniciando Backend - Zeine Medical App
echo ========================================

echo 📋 Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python não encontrado!
    echo 📥 Instale o Python em: https://www.python.org/downloads/
    echo ⚠️  Lembre-se de marcar "Add Python to PATH"
    pause
    exit /b 1
)

echo ✅ Python encontrado!

echo 📦 Instalando dependências...
pip install -r requirements.txt

echo 🔧 Testando conexão com banco...
python backend/test_connection.py

echo 🚀 Iniciando servidor...
cd backend
python main.py

pause



