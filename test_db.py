#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import sys
import os
sys.path.append('backend')

from backend.database import test_connection, get_db
from backend.models import Doctor
from sqlalchemy.orm import Session

def main():
    print("Testando conexão com banco de dados...")
    
    if test_connection():
        print("✅ Conexão estabelecida!")
        
        # Testar busca de médicos
        try:
            db = next(get_db())
            doctors = db.query(Doctor).limit(5).all()
            print(f"📊 Encontrados {len(doctors)} médicos:")
            
            for doctor in doctors:
                print(f"  - {doctor.name} ({doctor.specialty}) - Rating: {doctor.rating}")
                
        except Exception as e:
            print(f"❌ Erro ao buscar médicos: {e}")
        finally:
            if 'db' in locals():
                db.close()
    else:
        print("❌ Falha na conexão")

if __name__ == "__main__":
    main()
