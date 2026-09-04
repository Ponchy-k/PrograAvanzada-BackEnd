---
title: "Sistema Embebido de Control de Acceso por Identificación Dactilar con Persistencia Relacional"
description: "Desarrollo de un prototipo IoT de seguridad física para control de acceso automatizado mediante biometría dactilar con microcontrolador en C++, bus serial y registro de eventos en MySQL/PostgreSQL."
category: "Hardware & IoT"
status: "Completado"
startDate: "2024"
endDate: "2024"
institution: "Universidad Franz Tamayo (UNIFRANZ) · Laboratorio de Sistemas Embebidos e IoT"
collaborators: ["Dieter Fritz Kollros Olguin"]
tags: ["C++", "Arduino / ESP32", "Sensor Biométrico", "MySQL", "PostgreSQL", "Python", "Automatización"]
featured: true
repoUrl: "https://github.com"
---

## Resumen del Proyecto

Este proyecto aborda la seguridad física y el control de asistencia en recintos de acceso restringido (laboratorios de computación y salas de servidores). Se construyó un prototipo funcional de cerradura inteligente que autentica a los usuarios autorizados mediante su huella dactilar en menos de un segundo (<0.8s), accionando automáticamente el mecanismo electromecánico de apertura y registrando cada intento con timestamp en una base de datos relacional.

---

## Componentes del Hardware y Arquitectura

1. **Unidad de Control (Microcontrolador):** Microcontrolador (Arduino / ESP32) programado en **C++** de bajo nivel para garantizar mínima latencia en la lectura de pines y comunicación por bus serie.
2. **Módulo Sensor Biométrico (AS608 / R307):** Sensor óptico de huella dactilar con procesador DSP integrado para extracción de minucias y comparación 1:N en memoria flash interna.
3. **Mecanismo de Accionamiento:** Servomotor de alto torque / solenoide electromagnético controlado mediante etapa de potencia con transistor y diodo de protección flyback.
4. **Interfaz de Usuario:** Pantalla LCD I2C 16x2 / LEDs de estado (Verde = Acceso Concedido, Rojo = Denegado) y buzzer acústico para retroalimentación inmediata.
5. **Módulo de Registro & Servidor:** Script en **Python** que escucha los eventos seriales del microcontrolador e interactúa con una base de datos relacional (**MySQL / PostgreSQL**).

---

## Flujo Lógico y Comunicación

```
[Usuario Coloca Dedo] 
        │
        ▼
[Sensor AS608 Captura Imagen] ──▶ [Extracción de Minucias DSP]
        │
        ├── (Coincidencia: ID #) ──▶ [C++ activa Actuador] ──▶ [Puerta Abierta (5s)]
        │                                  │
        │                                  ▼
        │                       [Python recibe evento serial]
        │                                  │
        │                                  ▼
        │                       [INSERT en BD: timestamp, user_id, status]
        │
        └── (Sin coincidencia) ────▶ [Alerta sonora + Log de intento fallido]
```

---

## Estructura de Base de Datos y Persistencia

El modelo relacional almacena la información de los usuarios registrados y la bitácora completa de accesos:

- **Tabla `usuarios`:** `id_usuario`, `nombre`, `apellido`, `codigo_estudiante`, `fingerprint_slot_id`, `rol`, `fecha_registro`.
- **Tabla `logs_acceso`:** `id_log`, `id_usuario`, `fecha_hora`, `estado_acceso` (`GRANTED` / `DENIED`), `motivo_rechazo`.

---

## Resultados y Validación Técnica

- **Tiempo de Respuesta:** Validación y apertura en menos de 0.8 segundos.
- **Tasa de Falso Rechazo (FRR):** Menor al 1.5% tras el proceso guiado de enrolamiento en dos fases.
- **Persistencia Confiable:** Registro transaccional íntegro en bases de datos relacionales sin pérdida de eventos de acceso.
