output "public_ip" {
  description = "Public IP address of the EC2 instance"
  value       = aws_instance.sre_server.public_ip
}

output "frontend_url" {
  description = "Frontend application URL"
  value       = "http://${aws_instance.sre_server.public_ip}"
}

output "grafana_url" {
  description = "Grafana dashboard URL"
  value       = "http://${aws_instance.sre_server.public_ip}:3000"
}

output "prometheus_url" {
  description = "Prometheus monitoring URL"
  value       = "http://${aws_instance.sre_server.public_ip}:9090"
}

output "security_group_id" {
  description = "Security group ID"
  value       = aws_security_group.sre_security_group.id
}