---
title: "Estudio Comparativo y Optimización de Consultas en Motores de Bases de Datos Relacionales: MySQL vs PostgreSQL"
authors: ["Dieter Fritz Kollros Olguin"]
venue: "Reporte de Investigación Técnica y Laboratorio de Bases de Datos · UNIFRANZ"
year: 2025
type: "Reporte Técnico / Artículo Académico"
tags: ["MySQL", "PostgreSQL", "Bases de Datos", "Optimización", "SQL", "Benchmarking"]
featured: true
citations: 0
bibtex: |
  @article{kollros2025optimizacion,
    title={Estudio Comparativo y Optimización de Consultas en Motores de Bases de Datos Relacionales: MySQL vs PostgreSQL},
    author={Kollros Olguin, Dieter Fritz},
    journal={Reporte de Investigación de Ingeniería de Sistemas, UNIFRANZ},
    year={2025}
  }
---

## Resumen y Objetivos

Este reporte presenta un análisis empírico y comparativo entre los motores relacionales **MySQL (InnoDB)** y **PostgreSQL** al procesar consultas complejas de agregación, uniones múltiples (`JOIN`) y transacciones concurrentes bajo el estándar ACID.

---

## Metodología y Pruebas de Rendimiento

Se estructuró un conjunto de pruebas con esquemas relacionales normalizados hasta la Tercera Forma Normal (3FN) conteniendo más de 1 millón de registros simulados. Se analizaron los planes de ejecución mediante `EXPLAIN ANALYZE`:

1. **Impacto de Índices B-Tree vs Índices Compuestos:** Reducción de lecturas secuenciales a búsquedas indexadas directas con mejoras de tiempo de respuesta de hasta un 70%.
2. **Consultas de Agregación Pesada (`GROUP BY` y `HAVING`):** PostgreSQL evidenció mayor eficiencia en paralelización de planes analíticos, mientras que MySQL demostró excelente latencia en lecturas clave-valor simples.
3. **Mantenimiento de Concurrencia (MVCC):** Evaluación del aislamiento transaccional bajo cargas concurrentes intensivas.
