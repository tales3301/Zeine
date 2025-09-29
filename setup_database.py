#!/usr/bin/env python3
"""
Script para configurar o banco de dados com as categorias e médicos
"""

import psycopg2
import os
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    """Conectar ao banco Supabase"""
    try:
        # Tentar usar a URL do Supabase primeiro
        database_url = os.getenv("DATABASE_URL")
        if not database_url:
            # Fallback para variáveis individuais
            host = os.getenv("DB_HOST", "localhost")
            port = os.getenv("DB_PORT", "5432")
            database = os.getenv("DB_NAME", "postgres")
            user = os.getenv("DB_USER", "postgres")
            password = os.getenv("DB_PASSWORD", "password")
            
            database_url = f"postgresql://{user}:{password}@{host}:{port}/{database}"
        
        conn = psycopg2.connect(database_url)
        return conn
    except Exception as e:
        print(f"Erro ao conectar ao banco: {e}")
        return None

def execute_sql_file(conn, file_path):
    """Executar arquivo SQL"""
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            sql_content = file.read()
        
        cursor = conn.cursor()
        cursor.execute(sql_content)
        conn.commit()
        cursor.close()
        print(f"✅ Arquivo {file_path} executado com sucesso!")
        return True
    except Exception as e:
        print(f"❌ Erro ao executar {file_path}: {e}")
        return False

def main():
    """Função principal"""
    print("🚀 Configurando banco de dados...")
    
    conn = get_connection()
    if not conn:
        print("❌ Não foi possível conectar ao banco de dados")
        return
    
    try:
        # Executar arquivos SQL em ordem
        sql_files = [
            "database/schema.sql",
            "database/update_schema_final.sql"
        ]
        
        for sql_file in sql_files:
            if os.path.exists(sql_file):
                execute_sql_file(conn, sql_file)
            else:
                print(f"⚠️ Arquivo {sql_file} não encontrado")
        
        print("\n🎉 Banco de dados configurado com sucesso!")
        print("🌐 Agora você pode iniciar o backend com: python backend/main.py")
        
    except Exception as e:
        print(f"❌ Erro durante configuração: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    main()



