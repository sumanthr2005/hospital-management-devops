# Hospital Management System

A minimal microservices-based Hospital Management System for college DevOps projects.

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** React
- **Database:** MongoDB
- **DevOps:** Docker, Kubernetes, GitHub Actions, Terraform, Ansible, Prometheus, Grafana

## Project Structure

```
hospital-management-system/
├── services/
│   ├── auth-service/
│   ├── patient-service/
│   ├── doctor-service/
│   └── appointment-service/
├── frontend/
├── docker/
├── kubernetes/
├── terraform/
├── ansible/
├── monitoring/
└── .github/workflows/
```

## Quick Start

### With Docker Compose

```bash
cd hospital-management-system
docker-compose up -d
```

- Frontend: http://localhost:3000
- Auth: http://localhost:3001
- Patient: http://localhost:3002
- Doctor: http://localhost:3003
- Appointment: http://localhost:3004
- MongoDB: localhost:27017
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3005 (admin/admin)

### Local Development

1. Start MongoDB locally.
2. Copy `.env.example` to `.env` in each service and frontend.
3. Install and run each service: `npm install && npm start`
4. Run frontend: `cd frontend && npm install && npm start`

## Endpoints

- **Health:** `GET /health` (all services)
- **Metrics:** `GET /metrics` (all services, Prometheus format)

## CI/CD (GitHub Actions)

1. Add repository secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, and optionally `KUBE_CONFIG` (base64-encoded kubeconfig for Kubernetes deploy).
2. Replace `your-dockerhub-username` in `kubernetes/*.yaml` with your Docker Hub username (or use the same in workflow and K8s).
3. Push to `main` or `master` to run: install → build images → push to Docker Hub → deploy to Kubernetes (if `KUBE_CONFIG` is set).

## Monitoring

- **Prometheus:** http://localhost:9090 — scrapes `/metrics` from all four backend services.
- **Grafana:** http://localhost:3005 — login `admin` / `admin`. Add Prometheus data source (URL: `http://prometheus:9090` when using docker-compose). Import dashboard: Create → Import → Upload `monitoring/grafana-dashboard.json`.

## License

MIT
