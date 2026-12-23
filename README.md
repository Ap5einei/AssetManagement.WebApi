AssetManagement.WebApi

<img width="1683" height="971" alt="Näyttökuva 2026-11-29 185131" src="https://github.com/user-attachments/assets/9f9b5ddd-5fe1-4eb9-943a-b1bb438128f8" />

A production-ready, enterprise-grade C# / .NET Web API and React/TypeScript fullstack solution built for modern Asset and Ticket tracking. This system is architected to solve core resource-tracking problems, ensuring high availability, strict clean code guidelines, Zero-Secret security, and automated container orchestration.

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

2. Run the Containerized Database:powershell
$env:MSSQL_SECURE_PASSWORD="EnterpriseSecureToken_2026_Prod!"
docker compose up -d


4. Launch the Web API:powershell
dotnet build
$env:ASPNETCORE_ENVIRONMENT="Development"
dotnet .\bin\Debug\net10.0\AssetManagement.WebApi.dll


Note: On startup, the engine automatically verifies database parity, executes missing Entity Framework migrations, and seeds deterministic mock asset logs into the database.
6. Explore Swagger UI: Navigate to http://localhost:5000/swagger/index.html

Option B: Kubernetes Deployment (k8s/)

1. Build Multi-Stage Production Container:powershell
docker build -t asset-management-api:latest .

3. Inject Kubernetes Secret & Deploy Cluster:powershell
kubectl create secret generic db-secret --from-literal=connection-string="Server=host.docker.internal,1433;Database=AssetManagementDb;User Id=sa;Password=EnterpriseSecureToken_2026_Prod!;TrustServerCertificate=True;"
kubectl apply -f k8s/deployment.yaml
kubectl get pods,svc

Option C: Infrastructure as Code (terraform/)

bash
cd terraform
terraform init
export TF_VAR_mssql_password="EnterpriseSecureToken_2026_Prod!"
terraform apply -auto-approve

📐 Project Structure

<img width="686" height="336" alt="diagram (1)" src="https://github.com/user-attachments/assets/addff40c-a827-4ca9-b178-5336fc7eadf5" /><svg class="dark " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 685.7 336" width="685.7" height="336" id="mfb643f__root" data-diagram-type="ascii"><style>.mercat text{font-family:'Google Sans',Roboto,Arial,sans-serif;fill:var(--m-text);dominant-baseline:central}.mercat .m-edge .m-path{fill:none;stroke:var(--m-line);stroke-width:1.5px}.mercat .m-note .m-label{fill:var(--m-note-text)}.mercat .t-label{font-size:13px;font-weight:500}#mfb643f__root{--m-text:#1f1f1f;--m-line:#80868b;--m-note-text:#1f1f1f}#mfb643f__root.dark{--m-text:#e3e3e3;--m-line:#ababab;--m-note-text:#e3e3e3}#mfb643f__root .bus-line{fill:none;stroke:var(--m-line);stroke-width:1.5px;stroke-linecap:round;stroke-linejoin:round}#mfb643f__root .annotation-text{fill:var(--m-text);font-size:13px;font-weight:500;white-space:pre}#mfb643f__root text{font-family:Google Sans Mono, Roboto Mono, monospace}</style><g class="mercat mercat-ascii"><g class="m-edge" id="mfb643f__edge__pt__a1__0" data-role="connector"><line x1="19.25" y1="47" x2="36.25" y2="47" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a3__0" data-role="connector"><line x1="19.25" y1="69" x2="36.25" y2="69" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a5__0" data-role="connector"><line x1="19.25" y1="91" x2="36.25" y2="91" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a7__0" data-role="connector"><line x1="19.25" y1="113" x2="36.25" y2="113" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a9__0" data-role="connector"><line x1="19.25" y1="135" x2="36.25" y2="135" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a11__0" data-role="connector"><line x1="19.25" y1="157" x2="36.25" y2="157" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a13__0" data-role="connector"><line x1="19.25" y1="179" x2="36.25" y2="179" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a15__0" data-role="connector"><line x1="19.25" y1="201" x2="36.25" y2="201" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a17__0" data-role="connector"><line x1="19.25" y1="223" x2="36.25" y2="223" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a19__0" data-role="connector"><line x1="19.25" y1="245" x2="36.25" y2="245" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a21__0" data-role="connector"><line x1="19.25" y1="267" x2="36.25" y2="267" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a22__0" data-role="connector"><line x1="19.25" y1="289" x2="36.25" y2="289" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__a24__0" data-role="connector"><line x1="19.25" y1="311" x2="36.25" y2="311" class="m-path bus-line"/></g><g class="m-edge" id="mfb643f__edge__pt__pt__0" data-role="connector"><line x1="19.25" y1="47" x2="19.25" y2="311" class="m-path bus-line"/></g><g class="m-node m-note" id="mfb643f__note__a0" data-role="annotation"><text x="15" y="25" class="m-label t-label annotation-text" text-anchor="start">AssetManagement.WebApi/</text></g><g class="m-node m-note" id="mfb643f__note__a1" data-role="annotation"><text x="49" y="47" class="m-label t-label annotation-text" text-anchor="start">client/</text></g><g class="m-node m-note" id="mfb643f__note__a2" data-role="annotation"><text x="210.5" y="47" class="m-label t-label annotation-text" text-anchor="start"># React + TypeScript frontend application</text></g><g class="m-node m-note" id="mfb643f__note__a3" data-role="annotation"><text x="49" y="69" class="m-label t-label annotation-text" text-anchor="start">Controllers/</text></g><g class="m-node m-note" id="mfb643f__note__a4" data-role="annotation"><text x="210.5" y="69" class="m-label t-label annotation-text" text-anchor="start"># Exposes REST API endpoints and handles HTTP transport</text></g><g class="m-node m-note" id="mfb643f__note__a5" data-role="annotation"><text x="49" y="91" class="m-label t-label annotation-text" text-anchor="start">Data/</text></g><g class="m-node m-note" id="mfb643f__note__a6" data-role="annotation"><text x="210.5" y="91" class="m-label t-label annotation-text" text-anchor="start"># Entity Framework DbContext configurations and DB mappings</text></g><g class="m-node m-note" id="mfb643f__note__a7" data-role="annotation"><text x="49" y="113" class="m-label t-label annotation-text" text-anchor="start">docs/</text></g><g class="m-node m-note" id="mfb643f__note__a8" data-role="annotation"><text x="210.5" y="113" class="m-label t-label annotation-text" text-anchor="start"># DevOps &amp; Kubernetes execution screenshots</text></g><g class="m-node m-note" id="mfb643f__note__a9" data-role="annotation"><text x="49" y="135" class="m-label t-label annotation-text" text-anchor="start">k8s/</text></g><g class="m-node m-note" id="mfb643f__note__a10" data-role="annotation"><text x="210.5" y="135" class="m-label t-label annotation-text" text-anchor="start"># Kubernetes Deployment and LoadBalancer Service manifests</text></g><g class="m-node m-note" id="mfb643f__note__a11" data-role="annotation"><text x="49" y="157" class="m-label t-label annotation-text" text-anchor="start">Models/</text></g><g class="m-node m-note" id="mfb643f__note__a12" data-role="annotation"><text x="210.5" y="157" class="m-label t-label annotation-text" text-anchor="start"># Strongly-typed database entities and schemas</text></g><g class="m-node m-note" id="mfb643f__note__a13" data-role="annotation"><text x="49" y="179" class="m-label t-label annotation-text" text-anchor="start">Repositories/</text></g><g class="m-node m-note" id="mfb643f__note__a14" data-role="annotation"><text x="210.5" y="179" class="m-label t-label annotation-text" text-anchor="start"># Abstract interfaces and query logic (Repository Pattern)</text></g><g class="m-node m-note" id="mfb643f__note__a15" data-role="annotation"><text x="49" y="201" class="m-label t-label annotation-text" text-anchor="start">terraform/</text></g><g class="m-node m-note" id="mfb643f__note__a16" data-role="annotation"><text x="210.5" y="201" class="m-label t-label annotation-text" text-anchor="start"># Infrastructure as Code (HCL) definitions</text></g><g class="m-node m-note" id="mfb643f__note__a17" data-role="annotation"><text x="49" y="223" class="m-label t-label annotation-text" text-anchor="start">Properties/</text></g><g class="m-node m-note" id="mfb643f__note__a18" data-role="annotation"><text x="210.5" y="223" class="m-label t-label annotation-text" text-anchor="start"># Local launch configurations and profile environment maps</text></g><g class="m-node m-note" id="mfb643f__note__a19" data-role="annotation"><text x="49" y="245" class="m-label t-label annotation-text" text-anchor="start">Dockerfile</text></g><g class="m-node m-note" id="mfb643f__note__a20" data-role="annotation"><text x="210.5" y="245" class="m-label t-label annotation-text" text-anchor="start"># Multi-stage production container build</text></g><g class="m-node m-note" id="mfb643f__note__a21" data-role="annotation"><text x="49" y="267" class="m-label t-label annotation-text" text-anchor="start">docker-compose.yml # Local multi-container orchestration</text></g><g class="m-node m-note" id="mfb643f__note__a22" data-role="annotation"><text x="49" y="289" class="m-label t-label annotation-text" text-anchor="start">appsettings.json</text></g><g class="m-node m-note" id="mfb643f__note__a23" data-role="annotation"><text x="210.5" y="289" class="m-label t-label annotation-text" text-anchor="start"># Environment configurations without sensitive data</text></g><g class="m-node m-note" id="mfb643f__note__a24" data-role="annotation"><text x="49" y="311" class="m-label t-label annotation-text" text-anchor="start">Program.cs</text></g><g class="m-node m-note" id="mfb643f__note__a25" data-role="annotation"><text x="210.5" y="311" class="m-label t-label annotation-text" text-anchor="start"># Dependency Injection engine and middleware setup</text></g></g></svg>

🔒 Coding Guidelines & Standards Compliance

This repository enforces strict industry-standard coding conventions:
• Asynchronous Execution: All I/O-bound database transactions natively utilize async and await keywords, preventing thread starvation.
• Dependency Injection (DI): Services and repositories are registered natively and resolved via interfaces (IAssetRepository) to adhere to SOLID principles.
• Naming Conventions: Strictly adheres to formal Microsoft C# Coding Guidelines (e.g., PascalCase for methods, camelCase with underscore prefixes _ for private read-only infrastructure variables).
• Model Validation: Implements strict Data Annotations and ModelState filters to ensure input data sanitization before it reaches the persistence layer.
![Architecture diagram of ap5einei/assetmanagement.webapi
