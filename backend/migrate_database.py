#!/usr/bin/env python3
"""
Script para migrar e sincronizar dados do banco
"""

import os
import sys
from sqlalchemy import text
from database import engine, test_connection
from models import Base, Doctor, Category, Appointment
from sqlalchemy.orm import sessionmaker

def migrate_database():
    """Executar migração do banco de dados"""
    print("🚀 Iniciando migração do banco de dados...")
    
    # Testar conexão
    if not test_connection():
        print("❌ Falha na conexão com banco de dados")
        return False
    
    try:
        # Criar todas as tabelas
        Base.metadata.create_all(bind=engine)
        print("✅ Tabelas criadas/verificadas com sucesso!")
        
        # Executar scripts SQL de migração
        SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
        db = SessionLocal()
        
        try:
            # Executar script de schema
            schema_file = "database/schema.sql"
            if os.path.exists(schema_file):
                with open(schema_file, 'r', encoding='utf-8') as file:
                    sql_content = file.read()
                
                # Executar comandos SQL um por vez
                commands = [cmd.strip() for cmd in sql_content.split(';') if cmd.strip()]
                for command in commands:
                    if command.upper().startswith(('CREATE', 'INSERT', 'UPDATE', 'ALTER')):
                        try:
                            db.execute(text(command))
                            print(f"✅ Executado: {command[:50]}...")
                        except Exception as e:
                            print(f"⚠️ Aviso ao executar comando: {e}")
                
                db.commit()
                print("✅ Script de schema executado!")
            
            # Executar script de atualização
            update_file = "database/update_schema_final.sql"
            if os.path.exists(update_file):
                with open(update_file, 'r', encoding='utf-8') as file:
                    sql_content = file.read()
                
                commands = [cmd.strip() for cmd in sql_content.split(';') if cmd.strip()]
                for command in commands:
                    if command.upper().startswith(('CREATE', 'INSERT', 'UPDATE', 'ALTER')):
                        try:
                            db.execute(text(command))
                            print(f"✅ Executado: {command[:50]}...")
                        except Exception as e:
                            print(f"⚠️ Aviso ao executar comando: {e}")
                
                db.commit()
                print("✅ Script de atualização executado!")
            
            # Verificar dados
            categories_count = db.query(Category).count()
            doctors_count = db.query(Doctor).count()
            
            print(f"\n📊 Dados no banco:")
            print(f"   - Categorias: {categories_count}")
            print(f"   - Médicos: {doctors_count}")
            
            return True
            
        except Exception as e:
            print(f"❌ Erro durante migração: {e}")
            db.rollback()
            return False
        finally:
            db.close()
            
    except Exception as e:
        print(f"❌ Erro geral na migração: {e}")
        return False

def verify_data():
    """Verificar se os dados estão corretos"""
    print("\n🔍 Verificando dados...")
    
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Verificar categorias
        categories = db.query(Category).all()
        print(f"📋 Categorias encontradas: {len(categories)}")
        for cat in categories:
            print(f"   - {cat.name} (ID: {cat.id})")
        
        # Verificar médicos
        doctors = db.query(Doctor).all()
        print(f"\n👨‍⚕️ Médicos encontrados: {len(doctors)}")
        for doctor in doctors[:5]:  # Mostrar apenas os primeiros 5
            print(f"   - {doctor.name} ({doctor.specialty}) - Categoria ID: {doctor.category_id}")
        
        if len(doctors) > 5:
            print(f"   ... e mais {len(doctors) - 5} médicos")
        
        return True
        
    except Exception as e:
        print(f"❌ Erro ao verificar dados: {e}")
        return False
    finally:
        db.close()

if __name__ == "__main__":
    print("🏥 Sistema de Migração - Zeine Medical App")
    print("=" * 50)
    
    # Executar migração
    if migrate_database():
        print("\n🎉 Migração concluída com sucesso!")
        
        # Verificar dados
        verify_data()
        
        print("\n✅ Banco de dados pronto para uso!")
        print("🌐 Execute: python backend/main.py para iniciar o servidor")
    else:
        print("\n❌ Falha na migração. Verifique os logs acima.")
        sys.exit(1)


