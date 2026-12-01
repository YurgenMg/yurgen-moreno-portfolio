---
title: "Torre de Control Logística"
summary: "Sistema integral de inteligencia operativa y automatización ETL para monitoreo en tiempo real de entregas OTIF, mermas e inventarios ABC-XYZ."
category: "Business Intelligence & Supply Chain"
stack: ["Power BI", "DAX", "SQL", "Python", "Power Query", "Parquet"]
repo_url: "https://github.com/YurgenMg/Torre_Control"
demo_url: ""
featured: true
key_metrics:
  - label: "Reducción en reportería"
    value: "-96%"
  - label: "Efectividad de entregas"
    value: "+35%"
  - label: "Ahorro operativo"
    value: "40 h/mes"
order: 1
---

### Contexto del Problema

La operación logística enfrentaba una fragmentación crítica de datos entre múltiples hojas de cálculo manuales y sistemas transaccionales aislados. El equipo invertía **8 horas semanales** consolidando reportes de despacho, devoluciones y niveles de inventario, lo que generaba decisiones reactivas, pérdida de trazabilidad en logística inversa y mermas por obsolescencia.

### Arquitectura & Solución Técnica

Se diseñó una arquitectura analítica basada en **esquema estrella (Star Schema)** con ingesta automatizada en Python y SQL, y capa semántica en Power BI (DAX + Power Query):

- **Capa de Ingesta & Limpieza:** Scripts modulares en Python con exportación columnar a Parquet (10x–50x más rápido que CSV) y consultas SQL con CTEs y Window Functions para consolidar despachos, rutas y devoluciones.
- **Modelo Dimensional:** Tablas de hechos (`fact_despachos`, `fact_inventarios`) conectadas a dimensiones normalizadas (`dim_clientes`, `dim_rutas`, `dim_productos`, `dim_calendario`) con segmentación ABC-XYZ.
- **Métricas DAX de Alto Desempeño:** Cálculo dinámico de OTIF (*On-Time In-Full*), *Fill Rate*, días de cobertura y análisis de causa raíz en logística inversa.

```sql
-- Cálculo de cumplimiento OTIF y detección de cuellos de botella por ruta
WITH entregas_evaluadas AS (
    SELECT
        d.ruta_id,
        d.fecha_despacho,
        CASE
            WHEN d.fecha_entrega_real <= d.fecha_promesa
             AND d.cantidad_entregada = d.cantidad_solicitada THEN 1
            ELSE 0
        END AS es_otif,
        DATEDIFF(MINUTE, d.hora_salida, d.hora_entrega) AS tiempo_transito_min
    FROM fact_despachos d
    WHERE d.estado_envio <> 'CANCELADO'
)
SELECT
    r.region,
    COUNT(*) AS total_despachos,
    ROUND(AVG(CAST(e.es_otif AS FLOAT)) * 100, 2) AS otif_pct,
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY e.tiempo_transito_min)
        OVER (PARTITION BY r.region) AS mediana_transito_min
FROM entregas_evaluadas e
INNER JOIN dim_rutas r ON e.ruta_id = r.ruta_id
GROUP BY r.region, e.tiempo_transito_min;
```

### Impacto & Resultados

- **Reducción del 96% en tiempos de reportería:** de 8 horas manuales a **15 minutos automatizados**, liberando más de 40 horas/mes del equipo operativo.
- **+35% en efectividad de entregas** y recuperación del **15% de activos** mediante análisis de causa raíz en logística inversa.
- **Reducción del 20% en mermas de inventario** y ahorro anual estimado de **$10.000.000 COP** por optimización de rutas y coberturas.
