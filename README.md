# Sistema de Gestión de Citas y Turnos para Consultorios Médicos

<<<<<<< HEAD
=======
Este proyecto consiste en el desarrollo de una aplicación web empresarial para la gestión de citas médicas, utilizando una arquitectura de microservicios. [cite_start]El sistema está diseñado para ser escalable, resiliente y seguro, aplicando patrones de diseño modernos y las mejores prácticas de la industria[cite: 3, 9].

## Arquitectura General

[cite_start]La solución se basa en una arquitectura de microservicios robusta, compuesta por servicios de negocio y servicios de infraestructura que garantizan la correcta comunicación y gestión en un entorno distribuido[cite: 9, 10].

- [cite_start]**Backend:** Desarrollado en Java con el ecosistema de Spring (Spring Boot, Spring Cloud)[cite: 21, 22, 25].
- [cite_start]**Frontend:** Desarrollado con Angular, proporcionando una interfaz de usuario moderna y reactiva[cite: 26].
- [cite_start]**Contenerización:** Cada microservicio será desplegado utilizando Docker y orquestado con Kubernetes[cite: 28].
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

## Tecnologías Utilizadas

A continuación se listan las tecnologías clave que se implementarán en el proyecto.

### **Backend**
- Java 17+
- Maven 3.8+
- Spring Boot 3.x
- Spring Cloud
- Spring Security (OAuth2 & JWT)
- Spring Data JPA
- Resilience4J (Circuit Breaker)
- RabbitMQ / Kafka
- PostgreSQL

### **Frontend**
- Node.js 18+
- Angular 16+
- TypeScript

### **Infraestructura y Despliegue**
- Docker & Docker Compose
- Kubernetes (K8s)
- Nginx

### **Observabilidad**
- Spring Boot Actuator
- Prometheus & Grafana
- ELK Stack (Elasticsearch, Logstash, Kibana)

## Estructura del Repositorio