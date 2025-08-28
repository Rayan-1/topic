from fastapi import APIRouter, HTTPException
from database import get_db_connection
from models import Reserva
import sqlite3
from prometheus_client import Gauge, Counter

router = APIRouter()

# Métricas Prometheus
RESERVAS_TOTAL = Gauge('reservas_total', 'Total number of reservations')
RESERVAS_ERROS = Counter('reservas_errors_total', 'Total reservation errors', ['type'])

@router.post("/reservas")
def criar_reserva(reserva: Reserva):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Verificar se a rota existe
        cursor.execute("SELECT * FROM rotas WHERE id = ?", (reserva.rota_id,))
        rota = cursor.fetchone()
        
        if not rota:
            RESERVAS_ERROS.labels(type='rota_nao_encontrada').inc()
            raise HTTPException(status_code=404, detail="Rota não encontrada")
        
        # Verificar se o assento está disponível
        cursor.execute(
            "SELECT * FROM reservas WHERE data = ? AND assentos_reservados = ?",
            (reserva.data, reserva.assentos_reservados)
        )
        
        reserva_existente = cursor.fetchone()
        if reserva_existente:
            RESERVAS_ERROS.labels(type='assento_ocupado').inc()
            raise HTTPException(status_code=400, detail="Assento já reservado para esta data")
        
        # Criar a reserva
        cursor.execute(
            "INSERT INTO reservas (rota_id, nome_passageiro, assentos_reservados, data) VALUES (?, ?, ?, ?)",
            (reserva.rota_id, reserva.nome_passageiro, reserva.assentos_reservados, reserva.data)
        )
        conn.commit()
        
        # Atualizar métrica
        RESERVAS_TOTAL.inc()
        
        return {"message": "Reserva criada com sucesso!"}
        
    except sqlite3.Error as e:
        RESERVAS_ERROS.labels(type='database').inc()
        raise HTTPException(status_code=500, detail=f"Erro ao criar reserva: {str(e)}")
        
    finally:
        conn.close()

@router.get("/reservas")
def listar_reservas():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute('''
            SELECT r.id, r.nome_passageiro, ro.origem, ro.destino, 
                   r.data, r.assentos_reservados, ro.horario
            FROM reservas r
            JOIN rotas ro ON r.rota_id = ro.id
            ORDER BY r.data DESC
        ''')
        
        rows = cursor.fetchall()
        
        # Atualizar métrica
        RESERVAS_TOTAL.set(len(rows))
        
        return {"reservas": [
            {
                "id": row[0],
                "nome_passageiro": row[1],
                "origem": row[2],
                "destino": row[3],
                "data": row[4],
                "assentos_reservados": row[5],
                "horario": row[6]
            }
            for row in rows
        ]}
        
    except sqlite3.Error as e:
        RESERVAS_ERROS.labels(type='database').inc()
        raise HTTPException(status_code=500, detail=f"Erro ao buscar reservas: {str(e)}")
        
    finally:
        conn.close()