#!/usr/bin/env python3
"""
Script para testar a conexão com o banco de dados
"""

import os
import sys
from dotenv import load_dotenv
from database import test_connection, engine
from models import Doctor, Category, Appointment
from sqlalchemy.orm import sessionmaker

def test_database_operations():
    """Testar operações básicas no banco"""
    print("🔍 Testando operações do banco de dados...")
    
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Testar consulta de categorias
        categories = db.query(Category).limit(5).all()
        print(f"✅ Categorias encontradas: {len(categories)}")
        for cat in categories:
            print(f"   - {cat.name}")
        
        # Testar consulta de médicos
        doctors = db.query(Doctor).limit(5).all()
        print(f"\n✅ Médicos encontrados: {len(doctors)}")
        for doctor in doctors:
            print(f"   - {doctor.name} ({doctor.specialty})")
        
        # Testar relacionamentos
        if doctors:
            doctor = doctors[0]
            if doctor.category:
                print(f"\n✅ Relacionamento funcionando: {doctor.name} -> {doctor.category.name}")
            else:
                print(f"\n⚠️ Médico {doctor.name} não tem categoria associada")
        
        return True
        
    except Exception as e:
        print(f"❌ Erro ao testar operações: {e}")
        return False
    finally:
        db.close()

def main():
    """Função principal de teste"""
    print("🏥 Teste de Conexão - Zeine Medical App")
    print("=" * 50)
    
    # Carregar variáveis de ambiente
    load_dotenv()
    
    # Testar conexão básica
    print("1️⃣ Testando conexão básica...")
    if not test_connection():
        print("❌ Falha na conexão básica")
        sys.exit(1)
    
    # Testar operações
    print("\n2️⃣ Testando operações do banco...")
    if not test_database_operations():
        print("❌ Falha nas operações do banco")
        sys.exit(1)
    
    print("\n🎉 Todos os testes passaram!")
    print("✅ Banco de dados está funcionando corretamente")
    print("🌐 Você pode iniciar o servidor com: python backend/main.py")

if __name__ == "__main__":
    main()


