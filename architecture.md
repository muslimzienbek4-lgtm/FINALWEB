# System Architecture Diagram

```text
                        +------------------+
                        |      Users       |
                        +------------------+
                                  |
                                  v
                        +------------------+
                        | Frontend (Nginx) |
                        +------------------+
                                  |
                                  v
                    +--------------------------+
                    |      Microservices       |
                    +--------------------------+
                    | Auth Service             |
                    | Product Service          |
                    | Order Service            |
                    | Payment Service          |
                    | User Service             |
                    | Chat Service             |
                    +--------------------------+
                                  |
                                  v
                        +------------------+
                        |   PostgreSQL DB  |
                        +------------------+

------------------------------------------------------------

Monitoring & Observability

Prometheus  --->  Grafana
     |
     +--> Node Exporter
     |
     +--> PostgreSQL Exporter

------------------------------------------------------------

Infrastructure & Automation

Terraform  ---> Infrastructure Provisioning
Ansible    ---> Configuration & Deployment

------------------------------------------------------------

Orchestration

Docker Compose
Docker Swarm
Kubernetes
```