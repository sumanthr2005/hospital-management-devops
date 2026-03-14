output "vpc_id" {
  value       = aws_vpc.main.id
  description = "VPC ID"
}

output "public_subnet_ids" {
  value       = aws_subnet.public[*].id
  description = "Public subnet IDs"
}

output "security_group_id" {
  value       = aws_security_group.app.id
  description = "Security group ID"
}

output "vm_public_ip" {
  value       = var.create_vm ? aws_instance.app[0].public_ip : null
  description = "EC2 instance public IP"
}

output "eks_cluster_endpoint" {
  value       = var.create_eks ? aws_eks_cluster.main[0].endpoint : null
  description = "EKS cluster API endpoint"
}
