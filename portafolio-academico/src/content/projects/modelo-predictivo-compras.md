---
title: "Modelo Predictivo de Conversión y Comportamiento en E-Commerce con Machine Learning"
description: "Diseño, entrenamiento y evaluación de modelos supervisados de Machine Learning en Python para predecir la propensión de compra de visitantes web, analizando métricas de navegación y duración de sesión."
category: "I+D"
status: "Completado"
startDate: "2025"
endDate: "2025"
institution: "Universidad Franz Tamayo (UNIFRANZ) · Minería de Datos y Machine Learning"
collaborators: ["Dieter Fritz Kollros Olguin"]
tags: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "PostgreSQL", "Data Analytics"]
featured: true
repoUrl: "https://github.com"
---

## Resumen del Proyecto

Este proyecto investiga la aplicación de técnicas de **Machine Learning supervisado** en la optimización de tasas de conversión para plataformas de comercio electrónico. Se desarrolló un pipeline predictivo capaz de inferir la probabilidad de que un visitante concrete una compra durante su sesión de navegación, permitiendo la activación de estrategias dinámicas en tiempo real.

---

## Metodología y Pipeline Experimental (CRISP-DM)

1. **Extracción y Preprocesamiento de Datos:**
   - Análisis de variables de comportamiento: páginas de productos visitadas, tiempo de permanencia en checkout, procedencia del tráfico, tipo de usuario (nuevo vs recurrente) y tasas de rebote.
   - Limpieza, imputación de datos atípicos y normalización con **Pandas** y **NumPy**.

2. **Ingeniería de Características (Feature Engineering):**
   - Escalado de variables continuas con `StandardScaler`.
   - Codificación One-Hot para variables categóricas (categorías de catálogo, navegador y dispositivo).
   - Generación de atributos calculados como *Índice de Interacción* y *Frecuencia Relativa de Clics*.

3. **Entrenamiento y Comparación de Modelos:**
   - Experimentación y validación cruzada estratificada (K-Fold, k=5) con **Scikit-Learn**:
     - *Regresión Logística* (Línea base)
     - *Random Forest Classifier*
     - *Gradient Boosting / XGBoost*
   - Optimización de hiperparámetros mediante búsqueda en cuadrícula (`GridSearchCV`).

---

## Resultados y Métricas Comparativas

| Modelo Evaluado | Exactitud (Accuracy) | ROC-AUC Score | F1-Score (Compra) |
| :--- | :--- | :--- | :--- |
| **Regresión Logística** | 81.4% | 0.83 | 0.76 |
| **Random Forest** | 87.2% | 0.88 | 0.83 |
| **Gradient Boosting** | **89.6%** | **0.91** | **0.87** |
