# CarMarket SRE Project

## Overview

CarMarket SRE Project is a distributed microservices-based web application designed to demonstrate Site Reliability Engineering (SRE) practices using Docker Swarm, Kubernetes, Terraform, Ansible, Prometheus, and Grafana.

The project implements a multi-orchestrated infrastructure with monitoring, automation, incident management, and scalability mechanisms.

---

# Technologies Used

## Containerization
- Docker
- Docker Compose

## Orchestration
- Docker Swarm
- Kubernetes

## Infrastructure as Code
- Terraform

## Configuration Management
- Ansible

## Monitoring & Observability
- Prometheus
- Grafana
- Node Exporter
- PostgreSQL Exporter

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL

---

# Microservices

1. Authentication Service
2. Product Service
3. Order Service
4. Payment Service
5. User Service
6. Chat Service

---

# Project Architecture

User → Frontend (Nginx) → Microservices → PostgreSQL

Monitoring:
Prometheus → Grafana

Infrastructure:
Terraform

Automation:
Ansible

Orchestration:
Docker Swarm + Kubernetes

---

# Docker Compose Deployment

## Run Application

```bash
docker compose up --build
```

## Stop Application

```bash
docker compose down
```

---

# Docker Swarm Deployment

## Initialize Swarm

```bash
docker swarm init
```

## Deploy Stack

```bash
docker stack deploy -c docker-stack.yml carmarket
```

## Check Services

```bash
docker service ls
```

---

# Kubernetes Deployment

## Apply Namespace

```bash
kubectl apply -f namespace.yaml
```

## Apply Deployments

```bash
kubectl apply -f services-deployment.yaml
```

## Apply Services

```bash
kubectl apply -f services-service.yaml
```

## Check Pods

```bash
kubectl get pods -n carmarket
```

---

# Terraform

## Initialize Terraform

```bash
terraform init
```

## Validate Configuration

```bash
terraform validate
```

## Generate Plan

```bash
terraform plan
```

---

# Ansible

## Run Playbook

```bash
ansible-playbook -i inventory.ini playbook.yml
```

---

# Monitoring

## Prometheus

```text
http://localhost:9091
```

## Grafana

```text
http://localhost:3001
```

Default credentials:
- Username: admin
- Password: admin

---

# Monitoring Metrics

Implemented metrics:
- CPU usage
- Memory usage
- Service uptime
- Request monitoring
- PostgreSQL monitoring

---

# Incident Simulation

Simulated incident:
- Order Service failure

Recovery:
- Service restart
- Monitoring verification
- Metrics normalization

---

# Capacity Planning

Implemented strategies:
- Horizontal scaling
- Service replicas
- Restart policies
- Health checks
- Kubernetes self-healing

---

# Project Deliverables

- 6+ Microservices
- Docker Compose configuration
- Docker Swarm deployment
- Kubernetes manifests
- Terraform files
- Ansible playbooks
- Prometheus monitoring
- Grafana dashboards
- Incident postmortem
- Capacity planning report

---

# Conclusion

This project demonstrates a complete implementation of Site Reliability Engineering principles in a distributed microservices environment using modern DevOps and cloud-native technologies.