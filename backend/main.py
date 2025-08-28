from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from rotas import router as rotas_router
from reservas import router as reservas_router
from prometheus_client import make_asgi_app, Counter, Histogram
import time

app = FastAPI(title="Coorpsol Nascente API", version="1.0.0")

# Métricas globais
REQUEST_COUNT = Counter(
    'http_requests_total', 
    'Total HTTP Requests', 
    ['method', 'endpoint', 'status_code']
)

REQUEST_LATENCY = Histogram(
    'http_request_duration_seconds',
    'HTTP request latency in seconds',
    ['endpoint']
)

# Middleware de métricas
@app.middleware("http")
async def monitor_requests(request: Request, call_next):
    start_time = time.time()
    
    try:
        response = await call_next(request)
        process_time = time.time() - start_time
        
        REQUEST_COUNT.labels(
            method=request.method,
            endpoint=request.url.path,
            status_code=response.status_code
        ).inc()
        
        REQUEST_LATENCY.labels(endpoint=request.url.path).observe(process_time)
        
        return response
        
    except Exception as e:
        REQUEST_COUNT.labels(
            method=request.method,
            endpoint=request.url.path,
            status_code=500
        ).inc()
        raise e

# Endpoint de métricas do Prometheus
metrics_app = make_asgi_app()
app.mount("/metrics", metrics_app)

# Configuração CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(rotas_router)
app.include_router(reservas_router)

# Health check
@app.get("/")
async def root():
    return {"message": "Bem-vindo à API Coorpsol Nascente"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "coorpsol-api",
        "timestamp": time.time()
    }