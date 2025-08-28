coorpsol-nascente/
├── backend/
│   ├── main.py              # App FastAPI principal
│   ├── rotas.py             # Endpoints de rotas
│   ├── reservas.py          # Endpoints de reservas
│   ├── database.py          # Conexão com SQLite
│   ├── models.py            # Modelos Pydantic
│   ├── requirements.txt     # Dependências Python
│   └── Dockerfile           # Container do backend
├── frontend/
│   └── (arquivos estáticos) # HTML, CSS, JS
├── grafana/
│   └── provisioning/
│       └── datasources/
│           └── datasource.yml
├── nginx.conf               # Configuração NGINX
├── docker-compose.yml       # Apps principais
├── docker-compose-monitoring.yml # Monitoramento
├── prometheus.yml           # Config Prometheus
└── README.md               # Esta documentação

1. Clone e prepare o projeto
git clone <repositorio>
cd topic

2. Execute as aplicações principais
docker-compose up -d --build

3. Execute o monitoramento
docker-compose -f docker-compose-monitoring.yml up -d

4. Acesse as aplicações
Frontend: http://localhost

![alt text](image-6.png)

Backend API: http://localhost:8000

Grafana: http://localhost:3001 (admin/admin)
![alt text](image-7.png)


Prometheus: http://localhost:9091
![
    # Verifique os targets - esta é a forma correta
curl http://localhost:9091/api/v1/targets
](image-8.png)

Dashboards Recomendados
FastAPI Monitoring - ID 11074

NGINX Metrics - ID 12708

Docker Monitoring - ID 193

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)
![alt text](image-5.png)

🌐 API Endpoints
Rotas
GET /rotas - Lista todas as rotas

POST /rotas - Cria nova rota

Reservas
GET /reservas - Lista todas as reservas

POST /reservas - Cria nova reserva

Monitoramento
GET /metrics - Métricas Prometheus

GET /health - Health check da API

Frontend
GET / - Aplicação principal

GET /nginx-metrics - Métricas NGINX

⚡ Comandos Úteis

Docker Compose
# Apps principais
docker-compose up -d --build
docker-compose down
docker-compose logs -f

# Monitoramento
docker-compose -f docker-compose-monitoring.yml up -d
docker-compose -f docker-compose-monitoring.yml down

# Ver todos os containers
docker ps
docker stats

Troubleshooting

# Ver logs específicos
docker-compose logs backend
docker-compose logs frontend

# Testar endpoints
curl http://localhost:8000/health
curl http://localhost:8000/metrics
curl http://localhost/nginx-metrics

# Entrar nos containers
docker exec -it topic-backend-1 /bin/bash
docker exec -it prometheus /bin/sh

Banco de Dados

# Acessar SQLite
sqlite3 rotas.db
.tables
.schema reservas

🔧 Configurações Importantes
Portas Utilizadas
80 - Frontend NGINX

8000 - Backend FastAPI

3001 - Grafana

9091 - Prometheus

8081 - cAdvisor

📊 Passo a Passo: Configuração do Grafana para Receber Métricas
🎯 Passo 1: Acessar o Grafana
URL: http://localhost:3001
Login:

Usuário: admin

Senha: admin

⚙️ Passo 2: Configurar Data Source do Prometheus
2.1 Navegar até Data Sources
Clique no ⚙️ "Configuration" (engrenagem) no menu lateral

Selecione "Data Sources"

2.2 Adicionar Novo Data Source
Clique no botão ➕ "Add data source"

Na lista de opções, selecione "Prometheus"

2.3 Configurar Conexão
Name: Prometheus
URL: http://prometheus:9090

Campos importantes:

Name: Prometheus (pode ser qualquer nome)

URL: http://prometheus:9090 ← ESSE É O MAIS IMPORTANTE!

Access: Proxy (deixe padrão)

2.4 Testar Conexão
Role para baixo

Clique em "Save & Test"

Deve aparecer: ✅ "Data source is working"

🔧 Se der erro na conexão - Soluções Alternativas
Problema: Cannot connect to Prometheus
Tente estas URLs alternativas:
# Opção 1: Host Docker interno
URL: http://host.docker.internal:9091

# Opção 2: IP do gateway Docker
URL: http://172.17.0.1:9091

# Opção 3: Seu IP local (descubra com: hostname -I)
URL: http://192.168.X.X:9091

Para descobrir seu IP:
# Linux:
hostname -I

# WSL2:
cat /etc/resolv.conf | grep nameserver | awk '{print $2}'

📈 Passo 3: Importar Dashboards Prontos
3.1 Navegar para Import
Clique no ➕ "Create" no menu lateral

Selecione "Import"

3.2 Importar Dashboards (Um por Um)

Para Backend FastAPI:
ID: 11074  → FastAPI Dashboard
ID: 13606  → Python Application Monitoring

Para Frontend NGINX:
ID: 12708  → NGINX Metrics
ID: 14515  → NGINX Overview

Para Docker/Containers:
ID: 193    → Docker Monitoring
ID: 179    → Docker Container Overview

3.3 Processo de Importação
Para cada ID:

Cole o número no campo "Import via grafana.com"

Clique em "Load"

Selecione "Prometheus" como Data Source

Clique em "Import"

3.3 Processo de Importação
Para cada ID:

Cole o número no campo "Import via grafana.com"

Clique em "Load"

Selecione "Prometheus" como Data Source

Clique em "Import"

🔍 Passo 4: Verificar se os Dados Estão Chegando
4.1 Verificar no Prometheus
Acesse: http://localhost:9091/targets

Deve mostrar todos como UP:

✅ prometheus (localhost:9090)

✅ cadvisor (cadvisor:8080)

✅ backend-fastapi (topic-backend-1:8000)

✅ frontend-nginx (topic-frontend-1:80)

4.2 Testar Métricas Manualmente

# Testar backend
curl http://localhost:8000/metrics | head -5

# Testar frontend  
curl http://localhost/nginx-metrics | head -5

# Health check
curl http://localhost:8000/health

4.3 Explorar no Grafana
Clique em 🔍 "Explore" no menu lateral

Selecione "Prometheus" como data source

Digite: http_requests_total

Execute a query

Deve mostrar dados das suas aplicações

⏰ Passo 5: Aguardar Coleta de Dados
Tempo necessário:
⏱️ 2-3 minutos para primeiros dados aparecerem

📊 5-10 minutos para gráficos completos

Se não vir dados imediatamente:
Aguarde alguns minutos

Atualize os dashboards (F5)

Verifique se as apps estão recebendo tráfego

🎨 Passo 6: Personalizar Dashboards (Opcional)
Criar Dashboard Personalizado:
➕ "Create" → "Dashboard"

➕ "Add new panel"

Configure as métricas:
Métricas sugeridas:

# Backend
http_requests_total
http_request_duration_seconds_bucket
rotas_total
reservas_total

# Frontend  
nginx_connections_active
nginx_requests_total

Configurar Visualizações:
Time series → Para gráficos temporais

Stat → Para valores atuais

Gauge → Para porcentagens

Table → Para dados tabulares

⚡ Passo 7: Configurar Alertas (Opcional)
7.1 Navegar para Alerting
⚡ "Alerting" no menu lateral

"Alert rules"

"New alert rule"

7.2 Alertas Recomendados:

# Alta taxa de erro
Expr: rate(http_requests_total{status_code=~"5.."}[5m]) / rate(http_requests_total[5m]) > 0.05

# Tempo de resposta alto
Expr: http_request_duration_seconds_quantile{quantile="0.95"} > 2

# Serviço down
Expr: up == 0

✅ Checklist Final de Verificação
✅ Grafana acessível em http://localhost:3001

✅ Data Source Prometheus configurado e testado

✅ Mensagem "Data source is working"

✅ Dashboards importados (mínimo: 193, 11074, 12708)

✅ Prometheus targets UP em http://localhost:9091/targets

✅ Dados aparecendo no Explore do Grafana

✅ Métricas respondendo via curl

🚨 Solução de Problemas Comuns
Problema: "No data" nos dashboards

# Solução:
1. Verifique targets: http://localhost:9091/targets
2. Teste métricas: curl http://localhost:8000/metrics
3. Aguarde 5 minutos
4. Recrie Prometheus: docker-compose -f docker-compose-monitoring.yml restart prometheus

Problema: Data source não conecta
# Solução:
1. Tente URL alternativa: http://host.docker.internal:9091
2. Verifique se Prometheus está rodando: docker ps
3. Verifique logs: docker-compose -f docker-compose-monitoring.yml logs prometheus

Problema: Dashboards não carregam
# Solução:
1. Use IDs alternativos: 13606 (Python), 14515 (NGINX)
2. Verifique conexão internet para download
3. Importe manualmente baixando JSONs do Grafana.com