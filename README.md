AssetManagement.WebApi

A production-ready, enterprise-grade C# / .NET Web API and React/TypeScript fullstack solution built for modern Asset and Ticket tracking. This system is architected to solve core resource-tracking problems, ensuring high availability, strict clean code guidelines, Zero-Secret security, and automated container orchestration.

<img width="1683" height="971" alt="Näyttökuva 2026-11-29 185131" src="https://github.com/user-attachments/assets/9f9b5ddd-5fe1-4eb9-943a-b1bb438128f8" />

🚀 Key Features & Architecture

• Clean Architecture & Domain Separation: Strictly isolates layers using specialized directories (Models, Data, Repositories, Controllers, and client).
• Repository Design Pattern: Decouples business logic and controllers from database queries using an abstract IAssetRepository layer for optimal testability.
• Enterprise Database & Containerization: Powered by a containerized Microsoft SQL Server (MSSQL 2022) instance managed via Docker Compose and multi-stage Dockerfile builds.
• Container Orchestration (Kubernetes): Configured with multi-replica (replicas: 2) high-availability deployments and LoadBalancer service routing (k8s/deployment.yaml).
• Infrastructure as Code (Terraform / OpenTofu): Automates isolated Docker networking and SQL Server container provisioning declaratively (terraform/main.tf).
• Zero-Secret Security Compliance: Database credentials and sensitive tokens are completely decoupled from the codebase and injected securely using .NET User Secrets, environment variables, and Kubernetes Secrets.

🛠️ Tech Stack

• Backend: .NET 10.0 (C# Web API, Strongly Typed, Async/Await architecture)
• Frontend: React, TypeScript, Vite (client/)
• Database & ORM: Microsoft SQL Server (MSSQL 2022) & Entity Framework Core (EF Core)
• DevOps & Cloud Native: Docker, Docker Compose, Kubernetes (kubeadm / kubectl), Terraform / OpenTofu (HCL)
• Documentation: Swagger UI (OpenAPI)

📸 Application & DevOps Execution Proofs


1. Fullstack Application UI (React + TypeScript + .NET API)

<img width="1683" height="971" alt="Näyttökuva 2026-11-29 185131" src="https://github.com/user-attachments/assets/9f9b5ddd-5fe1-4eb9-943a-b1bb438128f8" />

2. Kubernetes High-Availability Cluster (kubeadm & kubectl)

Running 2 load-balanced replicas (Available 2/2) of the containerized .NET Web API with database credentials injected via Kubernetes Secrets:

![alt text](kubernetes-cli.png)

Docker Desktop Cluster Dashboard	Kubernetes CLI (kubectl get pods,svc)

![alt text](kubernetes-dashboard.png)

3. Infrastructure as Code Lifecycle (Terraform / OpenTofu)

Declarative provisioning (terraform apply) and clean teardown (terraform destroy) of isolated Docker networks and SQL Server 2022 containers:
![alt text](terraform-apply.png)

Infrastructure Provisioning (apply)	Resource Teardown (destroy)

![alt text](terraform-destroy.png)


💻 Getting Started


Option A: Standard Local Development (.NET + Docker Compose)

1. Configure Local Secrets:powershell
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost,1433;Database=AssetManagementDb;User Id=sa;Password=EnterpriseSecureToken_2026_Prod!;TrustServerCertificate=True;"
Käytä koodia harkiten.
2. Run the Containerized Database:powershell
$env:MSSQL_SECURE_PASSWORD="EnterpriseSecureToken_2026_Prod!"
docker compose up -d
Käytä koodia harkiten.
3. Launch the Web API:powershell
dotnet build
$env:ASPNETCORE_ENVIRONMENT="Development"
dotnet .\bin\Debug\net10.0\AssetManagement.WebApi.dll
Käytä koodia harkiten.
Note: On startup, the engine automatically verifies database parity, executes missing Entity Framework migrations, and seeds deterministic mock asset logs into the database.
4. Explore Swagger UI: Navigate to http://localhost:5000/swagger/index.html

Option B: Kubernetes Deployment (k8s/)

1. Build Multi-Stage Production Container:powershell
docker build -t asset-management-api:latest .
Käytä koodia harkiten.
2. Inject Kubernetes Secret & Deploy Cluster:powershell
kubectl create secret generic db-secret --from-literal=connection-string="Server=host.docker.internal,1433;Database=AssetManagementDb;User Id=sa;Password=EnterpriseSecureToken_2026_Prod!;TrustServerCertificate=True;"
kubectl apply -f k8s/deployment.yaml
kubectl get pods,svc
Käytä koodia harkiten.

Option C: Infrastructure as Code (terraform/)

bash
cd terraform
terraform init
export TF_VAR_mssql_password="EnterpriseSecureToken_2026_Prod!"
terraform apply -auto-approve
Käytä koodia harkiten.

📐 Project Structure

Näytä koodi
Lataa diagrammin SVG

🔒 Coding Guidelines & Standards Compliance

This repository enforces strict industry-standard coding conventions:
• Asynchronous Execution: All I/O-bound database transactions natively utilize async and await keywords, preventing thread starvation.
• Dependency Injection (DI): Services and repositories are registered natively and resolved via interfaces (IAssetRepository) to adhere to SOLID principles.
• Naming Conventions: Strictly adheres to formal Microsoft C# Coding Guidelines (e.g., PascalCase for methods, camelCase with underscore prefixes _ for private read-only infrastructure variables).
• Model Validation: Implements strict Data Annotations and ModelState filters to ensure input data sanitization before it reaches the persistence layer.
![Architecture diagram of ap5einei/assetmanagement.webapi