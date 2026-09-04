---
title: "BMO - Asistente Interactivo de Apoyo Emocional y Análisis de Sentimiento"
description: "Aplicación interactiva diseñada para apoyar el bienestar emocional y la salud mental estudiantil, integrando procesamiento de lenguaje natural (NLP), seguimiento anímico y almacenamiento persistente en PostgreSQL."
category: "AI & Asistentes"
status: "Completado"
startDate: "2024"
endDate: "2024"
institution: "Universidad Franz Tamayo (UNIFRANZ) · Inteligencia Artificial y Desarrollo de Software"
collaborators: ["Dieter Fritz Kollros Olguin"]
tags: ["Python", "JavaScript", "HTML5 / CSS", "PostgreSQL", "C#", "NLP / IA"]
featured: true
repoUrl: "https://github.com"
---

## Resumen del Proyecto

**BMO** es un asistente virtual interactivo concebido para acompañar a los estudiantes en su gestión emocional diaria, combatiendo el estrés académico y la fatiga cognitiva. A través de una interfaz interactiva y empática inspirada en la personalidad lúdica de BMO, el sistema interactúa en lenguaje natural, analiza estados afectivos (ansiedad, estrés, frustración, motivación) y sugiere ejercicios adaptados como dinámicas de respiración guiada, pausas activas y diarios de autorreflexión.

---

## Arquitectura del Software

1. **Módulo de Procesamiento de Lenguaje Natural (NLP):**
   - Análisis de polaridad y subjetividad de las entradas textuales del usuario.
   - Clasificación de emociones primarias mediante algoritmos de procesamiento de texto en **Python**.
   - Detección de patrones de agotamiento o crisis para recomendar recursos de orientación.

2. **Frontend Reactivo & Dinámicas Web:**
   - Interfaz web desarrollada con **HTML5, CSS y JavaScript**.
   - Componentes interactivos con animaciones de respiración rítmica (técnicas Box Breathing y 4-7-8).
   - Modo interactivo con retroalimentación visual según las respuestas del asistente.

3. **Almacenamiento Persistente en PostgreSQL:**
   - Estructura relacional con esquemas normalizados para registrar el historial anímico (*Mood Tracker*), horas de descanso y notas reflexivas.
   - Consultas optimizadas para generar resúmenes estadísticos semanales de tendencias emocionales.
