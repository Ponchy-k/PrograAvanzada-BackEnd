---
title: "Sistema Multicapa de Registro e Información Académica en C# y Bases de Datos Relacionales"
description: "Desarrollo de una solución de software orientada a la administración universitaria y gestión de matrículas, con arquitectura en capas desacopladas, soporte para MySQL/PostgreSQL y generación de reportes."
category: "Software & Sistemas"
status: "Completado"
startDate: "2025"
endDate: "2025"
institution: "Universidad Franz Tamayo (UNIFRANZ) · Ingeniería de Software y Bases de Datos"
collaborators: ["Dieter Fritz Kollros Olguin"]
tags: ["C#", ".NET", "PostgreSQL", "MySQL", "SQL Relacional", "Arquitectura en Capas"]
featured: true
repoUrl: "https://github.com"
---

## Resumen del Proyecto

Plataforma de software integral para la administración académica, matriculación estudiantil, registro de calificaciones y asignación de infraestructura universitaria. Se diseñó bajo el paradigma de arquitectura en tres capas desacopladas (Capa de Presentación, Lógica de Negocio y Acceso a Datos), garantizando alta mantenibilidad y portabilidad entre motores de bases de datos relacionales (**MySQL** y **PostgreSQL**).

---

## Aspectos Arquitectónicos y Técnicos

1. **Arquitectura Multicapa (N-Tier):**
   - Separación estricta de responsabilidades utilizando Data Transfer Objects (DTOs), interfaces de repositorio y patrones de inyección de dependencias en C# (.NET).
   
2. **Consistencia Transaccional ACID:**
   - Implementación de transacciones y procedimientos almacenados para procesos críticos como la convalidación de asignaturas y cierre de periodos académicos.

3. **Trazabilidad y Auditoría mediante Triggers:**
   - Triggers automatizados a nivel de base de datos en PostgreSQL y MySQL para auditar modificaciones en las calificaciones de estudiantes con timestamp y usuario responsable.
