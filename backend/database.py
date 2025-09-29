from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# Carregar variáveis de ambiente
load_dotenv()

# URL do banco de dados Supabase
DATABASE_URL = os.getenv("DATABASE_URL")

# Se não encontrar, usar a URL do Supabase diretamente
if not DATABASE_URL:
    DATABASE_URL = "postgresql://postgres:99946894@db.yqfhydhwjfygkxtifwmp.supabase.co:5432/postgres"

print(f"Conectando ao banco: {DATABASE_URL}")

# Configurar engine com pool de conexões
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # Verificar conexões antes de usar
    pool_recycle=300,    # Reciclar conexões a cada 5 minutos
    echo=False           # Definir como True para ver queries SQL
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    """Dependency para obter sessão do banco de dados"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def test_connection():
    """Testar conexão com o banco de dados"""
    try:
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1"))
            print("Conexao com banco de dados estabelecida com sucesso!")
            return True
    except Exception as e:
        print(f"Erro ao conectar com banco de dados: {e}")
        return False