# Deployment Guide

## Overview
This guide explains how to deploy and run the microservices system using Docker.

## Requirements
Docker
Docker Compose

## Run the System
Open terminal in project folder and run:
docker-compose up --build

## Verify Containers
Run:
docker-compose ps

All services must be in Up status.

## Access
Frontend: http://localhost:8080
Grafana: http://localhost:3001
Prometheus: http://localhost:9091

## Monitoring
Open Prometheus:
http://localhost:9091
Go to Status → Targets and check all services are UP.

Open Grafana:
http://localhost:3001
Login: admin / admin

Add Prometheus data source:
http://prometheus:9090

Create dashboard with query:
up

## Incident Simulation
Change DB_HOST to wrong_db in docker-compose.yml
Restart order-service:
docker-compose up -d --build order-service

Result:
Order creation failed
Logs show database connection error

Fix:
Change DB_HOST back to db
Restart service:
docker-compose up -d --build order-service

System works normally again.

## Terraform
Run:
terraform init
terraform plan
terraform apply

Note:
AWS credentials are required for real deployment.

## Conclusion
The system is successfully deployed, monitored, and supports incident simulation and recovery.