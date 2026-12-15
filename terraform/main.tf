
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "unix:///var/run/docker.sock"
}

resource "docker_network" "beautycare_test_network" {
  name = var.docker_network_name
}

resource "docker_volume" "beautycare_test_volume" {
  name = var.docker_volume_name
}

output "docker_network_name" {
  value = var.docker_network_name
}

output "docker_volume_name" {
  value = var.docker_volume_name
}

output "deployment_environment" {
  value = var.environment
}