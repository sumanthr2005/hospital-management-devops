# Execution Plan – Hospital Management System

## 1. Architecture Overview

- **Microservices:** Auth, Patient, Doctor, Appointment (Node.js + Express).
- **Frontend:** React SPA (Axios, React Router).
- **Data:** MongoDB (one DB per service or shared instance with DBs).
- **DevOps:** Docker, Kubernetes, GitHub Actions, Terraform (AWS), Ansible, Prometheus, Grafana.

## 2. Folder Structure

Created as specified: `services/`, `frontend/`, `docker/`, `kubernetes/`, `terraform/`, `ansible/`, `monitoring/`, `.github/workflows/`.

## 3. Backend Services

Each service has:

- `server.js` – Express, CORS, JSON, MongoDB, `/health`, `/metrics` (prom-client).
- `src/config/db.js`, `src/config/metrics.js`.
- `src/models/`, `src/controllers/`, `src/routes/`.
- `package.json`, `.env.example`.

Auth: bcrypt + JWT, register/login.  
Appointment: duplicate booking prevented by check + unique index on (doctorId, date, time).

## 4. Frontend

React app with Login, Dashboard, Patients, Doctors, Appointments.  
`src/api/client.js` points to backend URLs (env vars).  
Protected routes via token in `localStorage`.

## 5. Docker

- `docker/Dockerfile.auth`, `Dockerfile.patient`, `Dockerfile.doctor`, `Dockerfile.appointment`, `Dockerfile.frontend`.
- `docker-compose.yml`: auth, patient, doctor, appointment, mongodb, prometheus, grafana.

## 6. Kubernetes

- `kubernetes/*.yaml`: deployments + services for mongodb, auth, patient, doctor, appointment, prometheus, grafana.
- Replace `your-dockerhub-username` in image names with your Docker Hub username before deploy.

## 7. Terraform

- `terraform/main.tf`: VPC, subnets, internet gateway, security group, optional EC2 VM, optional EKS.
- `variables.tf`, `outputs.tf`, `userdata.sh` for VM bootstrap.

## 8. Ansible

- `ansible/playbook.yml`: install Docker, Docker Compose, set env.
- `ansible/install-kubernetes.yml`: install kubelet, kubeadm, kubectl.
- `ansible/deploy-containers.yml`: run `docker compose up -d`.
- `ansible/inventory.yml`: local or remote hosts.

## 9. CI/CD

- `.github/workflows/devops.yml`: install deps → build Docker images → push to Docker Hub → deploy to Kubernetes (optional; needs `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `KUBE_CONFIG` secrets).

## 10. Monitoring

- `monitoring/prometheus.yml`: scrape `/metrics` of auth, patient, doctor, appointment.
- `monitoring/grafana-dashboard.json`: API request count, response time, uptime. Import manually in Grafana (Upload JSON).

## Execution Order

1. **Plan & structure** – Done.
2. **Create folder structure** – Done.
3. **Generate backend services** – Done.
4. **Generate frontend** – Done.
5. **Install dependencies** – Run `npm install` in each `services/*` and `frontend/`.
6. **Docker** – `docker compose up -d` from repo root (after copying `.env.example` to `.env` where needed).
7. **Kubernetes** – Replace `<DOCKERHUB_USER>`, then `kubectl apply -f kubernetes/`.
8. **Terraform** – Set `ami_id`, `key_name` (and optionally `create_eks`), then `terraform init && terraform apply`.
9. **Ansible** – Update `inventory.yml`, then `ansible-playbook -i inventory.yml playbook.yml`, then `deploy-containers.yml` or `install-kubernetes.yml` as needed.
10. **CI/CD** – Add GitHub secrets; push to main/master to run pipeline.
11. **Monitoring** – With docker-compose or K8s, open Prometheus (9090) and Grafana (3005/3000); add Prometheus data source in Grafana and import `grafana-dashboard.json`.

All services expose `GET /health` and `GET /metrics`.
