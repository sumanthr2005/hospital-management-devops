variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Project name prefix for resources"
  type        = string
  default     = "hospital-management-system"
}

variable "vpc_cidr" {
  description = "VPC CIDR block"
  type        = string
  default     = "10.0.0.0/16"
}

variable "azs" {
  description = "Availability zones"
  type        = list(string)
  default     = ["us-east-1a", "us-east-1b"]
}

variable "create_vm" {
  description = "Create EC2 VM instance"
  type        = bool
  default     = true
}

variable "create_eks" {
  description = "Create EKS Kubernetes cluster"
  type        = bool
  default     = false
}

variable "ami_id" {
  description = "AMI ID for EC2 (e.g. Ubuntu 22.04)"
  type        = string
  default     = ""
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}

variable "key_name" {
  description = "SSH key pair name for EC2"
  type        = string
  default     = ""
}
