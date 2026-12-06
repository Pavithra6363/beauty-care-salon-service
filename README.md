# beauty-care-salon-service
Salon Service Microservice using Spring Boot and DevOps


# BeautyCare Salon Service Microservice

## Project Description

BeautyCare Salon Service is a Spring Boot
microservice developed to manage beauty
services offered at salons and customers' homes.

## Features

- Display all beauty services
- Display service prices
- Manage salon services
- Manage home services
- Add new beauty services
- Update service details and prices
- Delete beauty services
- Search services by category

## Technologies Used

- Java 17
- Spring Boot
- Spring Data JPA
- Maven
- MySQL
- Git
- GitHub

## Application Port

8082

## API Endpoints

GET    /api/services
GET    /api/services/{id}
POST   /api/services
PUT    /api/services/{id}
DELETE /api/services/{id}

GET /api/services/type/SALON
GET /api/services/type/HOME

GET /api/services/category/Hair

## DevOps Implementation

The application will be integrated with:

- Jenkins
- Docker
- SonarQube
- Trivy
- Kubernetes
- Prometheus
- Grafana
