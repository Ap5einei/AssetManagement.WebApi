terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = ">= 3.0.0"
    }
  }
}

provider "docker" {}

variable "mssql_password" {
  description = "Turvallinen salasana SQL Serverille"
  type        = string
  sensitive   = true
}

resource "docker_network" "asset_network" {
  name = "asset-management-tf-net"
}

resource "docker_image" "mssql" {
  name         = "mcr.microsoft.com/mssql/server:2022-latest"
  keep_locally = true
}

resource "docker_container" "mssql_db" {
  image = docker_image.mssql.image_id
  name  = "asset-mssql-terraform"

  env = [
    "ACCEPT_EULA=Y",
    "MSSQL_SA_PASSWORD=${var.mssql_password}"
  ]

  ports {
    internal = 1433
    external = 1434
  }

  networks_advanced {
    name = docker_network.asset_network.name
  }
}
