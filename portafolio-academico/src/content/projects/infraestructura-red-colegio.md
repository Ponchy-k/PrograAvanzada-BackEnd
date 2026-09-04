---
title: "Diseño y Simulación de Infraestructura de Red para Institución Educativa"
description: "Diseño, dimensionamiento y simulación de una arquitectura de red jerárquica con segmentación VLAN, direccionamiento VLSM, enrutamiento Inter-VLAN y políticas de seguridad ACL para más de 200 terminales."
category: "Redes & Infraestructura"
status: "Completado"
startDate: "2024"
endDate: "2025"
institution: "Universidad Franz Tamayo (UNIFRANZ) · Telecomunicaciones y Redes"
supervisor: "Facultad de Ingeniería de Sistemas"
collaborators: ["Dieter Fritz Kollros Olguin"]
tags: ["Cisco Packet Tracer", "VLANs", "VLSM / Subnetting", "Routing & Switching", "Seguridad de Red", "DHCP/DNS"]
featured: true
repoUrl: "https://github.com"
---

## Resumen del Proyecto

El proyecto consistió en el diseño, dimensionamiento y simulación integral de la infraestructura de telecomunicaciones para una institución educativa secundaria con más de 500 usuarios potenciales (estudiantes, personal docente y administrativo). Se estructuró una red LAN y WLAN jerárquica que garantiza alta disponibilidad, aislamiento estricto de tráfico confidencial y optimización del ancho de banda.

---

## Arquitectura y Diseño Topológico

La topología implementada sigue el modelo jerárquico estándar de tres capas:

1. **Capa de Núcleo (Core):** Enrutamiento de alta velocidad y enlace troncal hacia el ISP.
2. **Capa de Distribución:** Aplicación de políticas de seguridad mediante Listas de Control de Acceso (ACL) y enrutamiento Inter-VLAN utilizando la técnica *Router-on-a-Stick*.
3. **Capa de Acceso:** Switches gestionables con asignación de puertos por VLAN y puntos de acceso inalámbrico (WAP) para cobertura en aulas y laboratorios.

---

## Segmentación por VLANs y Direccionamiento VLSM

Se aplicó la técnica **VLSM (Variable Length Subnet Masking)** a partir del bloque de red asignado para evitar el desperdicio de direcciones IP:

| VLAN ID | Nombre de VLAN | Propósito / Área | Máscara de Red | Capacidad de Hosts |
| :--- | :--- | :--- | :--- | :--- |
| **VLAN 10** | `ADMINISTRACION` | Dirección, Secretaría, Contabilidad | `/26` (255.255.255.192) | 62 hosts |
| **VLAN 20** | `DOCENTES` | Sala de profesores, Dirección académica | `/26` (255.255.255.192) | 62 hosts |
| **VLAN 30** | `LAB_COMPUTO` | 2 Laboratorios de informática y robótica | `/25` (255.255.255.128) | 126 hosts |
| **VLAN 40** | `ESTUDIANTES_WIFI` | Acceso inalámbrico para estudiantes | `/24` (255.255.255.0) | 254 hosts |
| **VLAN 99** | `MANAGEMENT` | Gestión remota de switches y routers | `/28` (255.255.255.240) | 14 hosts |

---

## Servicios de Red y Mecanismos de Seguridad

- **Servidor DHCP Dedicado:** Configuración de múltiples pools de direcciones con exclusión de IPs estáticas para servidores e impresoras.
- **Servidor DNS Local y Forwarding:** Resolución rápida de nombres de dominio locales y control de navegación externa.
- **Políticas de Seguridad (ACLs):**
  - Aislamiento total de la `VLAN 40 (Estudiantes)` para impedir el acceso no autorizado a los recursos de la `VLAN 10 (Administración)`.
  - Restricción de acceso a interfaces de gestión SSH/Telnet únicamente desde la subred administrativa autorizada.
- **Seguridad en Puertos (Port Security):** Limitación de direcciones MAC por puerto en switches de acceso para prevenir ataques de spoofing y conexión no autorizada de conmutadores secundarios.

---

## Validación y Métricas

La red fue validada exhaustivamente mediante pruebas de conectividad (ICMP ping, traceroute), verificación de convergencia de protocolos de enrutamiento y simulación de carga de tráfico concurrente en **Cisco Packet Tracer**, alcanzando un 100% de efectividad en las restricciones de seguridad y tiempos de respuesta mínimos.
