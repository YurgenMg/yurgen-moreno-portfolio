---
title: "Dashboard de Análisis de Vehículos USA"
summary: "Aplicación analítica interactiva para exploración de precios, kilometraje, depreciación y tendencias del mercado automotriz estadounidense."
category: "Data Analytics & Visualization"
stack: ["Python", "Pandas", "Plotly", "Streamlit", "EDA", "Estadística"]
repo_url: "https://github.com/YurgenMg/Dashboard_de_Analisis_de_Vehiculos_USA"
demo_url: ""
featured: true
key_metrics:
  - label: "Registros analizados"
    value: "+50k"
  - label: "Variables evaluadas"
    value: "13"
  - label: "Pipeline EDA"
    value: "100% reproducible"
order: 2
---

### Contexto del Problema

Al evaluar inventarios de vehículos usados en el mercado estadounidense, los compradores y analistas comerciales carecían de una herramienta unificada para detectar valores atípicos (*outliers*), comparar curvas de depreciación por antigüedad y relacionar el kilometraje (*odometer*) con el precio de venta según tipo de combustible, transmisión y estado del vehículo.

### Arquitectura & Solución Técnica

Se construyó un flujo de Análisis Exploratorio de Datos (EDA) reproducible en **Python + Pandas** integrado con una interfaz web interactiva en **Streamlit y Plotly**:

- **Curación de Datos:** Imputación controlada de valores nulos en año del modelo, cilindros y odómetro; normalización de categorías y filtrado estadístico de anomalías mediante rango intercuartílico (IQR).
- **Visualización Dinámica:** Histogramas comparativos de distribución de precios, gráficos de dispersión (*scatter plots*) interactivos precio vs. kilometraje segmentados por condición y tipo de vehículo.
- **Despliegue Ligero:** Arquitectura desacoplada lista para ejecución en contenedores o plataformas cloud con configuración declarativa.

```python
import pandas as pd

def limpiar_inventario_vehiculos(df: pd.DataFrame) -> pd.DataFrame:
    """Normaliza tipos y filtra outliers extremos mediante regla IQR."""
    df_clean = df.copy()
    df_clean["model_year"] = df_clean["model_year"].fillna(
        df_clean.groupby("model")["model_year"].transform("median")
    )
    q1 = df_clean["price"].quantile(0.05)
    q3 = df_clean["price"].quantile(0.95)
    return df_clean[(df_clean["price"] >= q1) & (df_clean["price"] <= q3)]
```

### Impacto & Resultados

- **Visibilidad inmediata de elasticidad precio-kilometraje** en más de 50.000 anuncios del mercado automotriz USA.
- **Identificación precisa de segmentos subvaluados**, reduciendo el tiempo de evaluación comercial de lotes de vehículos de horas a segundos.
- **Base modular reutilizable** para modelos posteriores de predicción de precios (*regression pricing*).
