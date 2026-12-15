variable "docker_network_name" {
  description = "Name of the Docker network"
  type        = string
  default     = "beautycare-terraform-test"
}

variable "docker_volume_name" {
  description = "Name of the Docker volume"
  type        = string
  default     = "beautycare-terraform-test-data"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "development"
}