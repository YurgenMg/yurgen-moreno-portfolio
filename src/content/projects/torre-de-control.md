---
title: "Torre de Control Logística"
summary: "Sistema integral de inteligencia operativa y pipeline ETL para monitoreo de KPIs logísticos (OTIF, Fill Rate, mermas) y modelado dimensional en Star Schema."
category: "Business Intelligence & Supply Chain"
stack: ["Power BI", "DAX", "Power Query", "SQL", "Python", "Parquet"]
repo_url: "https://github.com/YurgenMg/Torre_Control"
demo_url: ""
featured: true
diagram_id: "torre-de-control"
methodology_note: "Métricas técnicas del proyecto BI/ETL implementado para 3 departamentos operativos de La Pezcaderia SAS (2022–Actualidad): reducción del tiempo de consolidación semanal (8 h a 15 min), modelo dimensional de +100k registros y pronóstico de demanda sobre inventarios ABC-XYZ."
key_metrics:
  - label: "Consolidación (8 h → 15 min)"
    value: "-96%"
  - label: "Registros en Star Schema"
    value: "+100k"
  - label: "Precisión predictiva demanda"
    value: "85%"
order: 1
---

### Contexto del Problema

La operación logística enfrentaba fragmentación crítica de datos entre múltiples hojas de cálculo manuales y registros transaccionales aislados en 3 departamentos. El equipo invertía **8 horas semanales** consolidando reportes de despacho, devoluciones y niveles de inventario, dificultando la trazabilidad en logística inversa y el control oportuno de mermas.

### Arquitectura & Solución Técnica

Se diseñó una arquitectura analítica basada en **esquema estrella (Star Schema)** con ingesta automatizada en Python y SQL, y capa semántica en Power BI (DAX + Power Query):

- **Capa de Ingesta & Limpieza:** Scripts modulares en Python con exportación columnar a **Apache Parquet** y consultas SQL avanzadas con **CTEs y Window Functions** para consolidar despachos, rutas y devoluciones.
- **Modelo Dimensional (+100k registros):** Tablas de hechos (`fact_despachos`, `fact_inventarios`) conectadas a dimensiones normalizadas (`dim_clientes`, `dim_rutas`, `dim_productos`, `dim_calendario`) con segmentación ABC-XYZ.
- **Capa Semántica DAX:** Cálculo dinámico de OTIF (*On-Time In-Full*), *Fill Rate*, rotación, días de cobertura y pronóstico de demanda con **85% de precisión** para reposición de inventario.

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

- **Reducción del 96% en tiempo de consolidación:** de 8 horas manuales a **15 minutos automatizados**, liberando más de 40 horas mensuales en reportería operativa.
- **+35% en efectividad de entregas** y recuperación del **15% de activos** mediante análisis de causa raíz en logística inversa.
- **Reducción del 20% en mermas de inventario** y ahorro anual validado de **$10.000.000 COP** por optimización de rutas y coberturas.
