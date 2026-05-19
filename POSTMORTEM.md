# Incident Postmortem Report

## Incident Title
Order Service Failure Due to Service Unavailability

## Date
2026-05-18

## Severity
Medium

## Summary
During monitoring validation, the Order Service became unavailable after the container was intentionally stopped to simulate a production incident. Prometheus detected the failure immediately and marked the service status as DOWN.

## Impact
- Order processing became unavailable
- Users could not create new orders
- Partial degradation of the CarMarket platform occurred

## Detection
The issue was detected automatically through Prometheus monitoring.

Affected target:
- order-service:4003

Prometheus status:
- DOWN

## Root Cause
The incident was caused by intentional shutdown of the Order Service container using:

docker stop order_service

This simulated a real production outage scenario.

## Resolution
The service was restored using:

docker start order_service

After recovery:
- Prometheus target status returned to UP
- Metrics collection resumed successfully
- Order functionality became available again

## Recovery Time
Approximately 1 minute.

## Preventive Actions
1. Implement automated restart policies
2. Configure Kubernetes self-healing
3. Add Grafana alert notifications
4. Improve redundancy with replicas
5. Introduce automated health monitoring

## Lessons Learned
This incident demonstrated the effectiveness of:
- Prometheus monitoring
- Real-time observability
- Incident response workflow
- Service recovery procedures
- Microservices resilience mechanisms

## Final Outcome
The system recovered successfully with no permanent data loss.