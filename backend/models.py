from pydantic import BaseModel

class Rota(BaseModel):
    nome: str
    origem: str
    destino : str
    horario : str
    total_assentos: int
    
class Reserva(BaseModel):
    rota_id: int
    nome_passageiro: str
    assentos_reservados: int
    data: str