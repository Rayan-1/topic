import sqlite3
import os
from typing import List, Optional

# Configurar caminho do banco de dados para o Docker
DB_PATH = "/app/data/rotas.db"

# Garantir que o diretório existe
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

def get_db_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # CRIAR TABELAS DE ROTAS
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS rotas(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            origem TEXT NOT NULL,
            destino TEXT NOT NULL,
            horario TEXT NOT NULL,
            total_assentos INTEGER NOT NULL
        )
    """)
    
    cursor.execute(""" 
        CREATE TABLE IF NOT EXISTS reservas(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            rota_id INTEGER NOT NULL,
            nome_passageiro TEXT NOT NULL,
            assentos_reservados TEXT NOT NULL,
            data TEXT NOT NULL,
            FOREIGN KEY (rota_id) REFERENCES rotas(id)
        )
    """)
    
    # Inserir algumas rotas de exemplo se a tabela estiver vazia
    cursor.execute("SELECT COUNT(*) FROM rotas")
    if cursor.fetchone()[0] == 0:
        rotas_exemplo = [
            ("Rota 101", "São Paulo", "Rio de Janeiro", "08:00", 14),
            ("Rota 202", "Campinas", "Santos", "10:30", 14),
            ("Rota 303", "São Paulo", "Curitiba", "14:00", 14)
        ]
        
        cursor.executemany(
            "INSERT INTO rotas (nome, origem, destino, horario, total_assentos) VALUES (?, ?, ?, ?, ?)",
            rotas_exemplo
        )
    
    conn.commit()
    conn.close()

# Inicializar o banco
init_db()