from fastapi import APIRouter, HTTPException
from database import get_db_connection
from models import Rota
import sqlite3
from prometheus_client import Gauge, Counter

router = APIRouter()

# Métricas Prometheus
ROTAS_TOTAL = Gauge('rotas_total', 'Total number of routes')
ROTAS_ERROS = Counter('rotas_errors_total', 'Total route errors', ['type'])

@router.post("/rotas")
def criar_rota(rota: Rota):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute( 
           "INSERT INTO rotas (nome, origem, destino, horario, total_assentos) VALUES (?, ?, ?, ?, ?)",
            (rota.nome, rota.origem, rota.destino, rota.horario, rota.total_assentos)
        )
        conn.commit()
        
        # Atualizar métrica
        ROTAS_TOTAL.inc()
        
        return {"message": "Rota criada com sucesso!"}
        
    except sqlite3.Error as e:
        # Registrar erro na métrica
        ROTAS_ERROS.labels(type='database').inc()
        raise HTTPException(status_code=500, detail=f"Erro ao criar rota: {str(e)}")
        
    finally:
        conn.close()

@router.get("/rotas")
def listar_rotas():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute("SELECT id, nome, origem, destino, horario, total_assentos FROM rotas")
        rows = cursor.fetchall()
        
        # Atualizar métrica com total de rotas
        ROTAS_TOTAL.set(len(rows))
        
        return {"rotas": [
            {"id": r[0], "nome": r[1], "origem": r[2], "destino": r[3], "horario": r[4], "total_assentos": r[5]}
            for r in rows
        ]}
        
    except sqlite3.Error as e:
        # Registrar erro na métrica
        ROTAS_ERROS.labels(type='database').inc()
        raise HTTPException(status_code=500, detail=f"Erro ao buscar rotas: {str(e)}")
        
    finally:
        conn.close()