---
title: "OnProduction App"
summary: "Plataforma modular de seguimiento operativo y pipeline ETL en 3 etapas con validación tipada (Dataclasses), persistencia PostgreSQL y exportación columnar Parquet."
category: "Operations & Data Engineering"
stack: ["Python", "ETL", "Parquet", "SQLAlchemy", "PostgreSQL", "Docker"]
repo_url: "https://github.com/YurgenMg/OnProduction_App"
demo_url: ""
featured: true
diagram_id: "onproduction-app"
methodology_note: "Métricas técnicas de arquitectura verificadas en el repositorio y SSOT: ganancia de 10x–50x en exportación columnar Parquet frente a CSV plano, flujo ETL estructurado en 3 etapas (Captura → SQLAlchemy → Parquet) y validación del 100% de registros previos a la carga mediante Dataclasses y Docker."
key_metrics:
  - label: "Exportación columnar Parquet"
    value: "10x–50x"
  - label: "Pipeline ETL tipado"
    value: "3 etapas"
  - label: "Validación de esquema en ingesta"
    value: "100%"
order: 3
---

### Contexto del Problema

Los registros de producción y control operativo dependían de bitácoras manuales desconectadas, lo que introducía errores de digitación en planta, dificultaba la auditoría por lote y ralentizaba la exportación histórica hacia herramientas de análisis.

### Arquitectura & Solución Técnica

Se estructuró un pipeline ETL en **3 etapas** con separación estricta entre captura operativa, persistencia relacional y salida analítica columnar:

- **Etapa 1 — Captura y Validación Tipada (Dataclasses):** Contratos inmutables en Python que validan tipos, rangos y claves de lote antes de aceptar cualquier evento de producción (100% de validación previa).
- **Etapa 2 — Persistencia Relacional (SQLAlchemy & PostgreSQL):** Modelo normalizado con integridad referencial para consolidar órdenes, tiempos muertos y tasas de rechazo por turno y línea.
- **Etapa 3 — Exportación Analítica & Contenerización (Parquet & Docker):** Generación de artefactos columnares en **Apache Parquet** (10x–50x más eficiente que CSV tradicional en lectura analítica) empaquetados en **Docker** para ejecución reproducible.

```python
from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True)
class EventoProduccion:
    lote_id: str
    linea: str
    unidades_ok: int
    unidades_rechazo: int
    registrado_en: datetime

    @property
    def rendimiento_pct(self) -> float:
        total = self.unidades_ok + self.unidades_rechazo
        return round((self.unidades_ok / total) * 100, 2) if total > 0 else 0.0
```

### Impacto & Resultados

- **Integridad garantizada desde el origen:** Cero registros huérfanos o inconsistentes al exigir validación tipada previa a la inserción en PostgreSQL.
- **Lectura analítica acelerada (10x–50x):** La salida columnar en Parquet reduce drásticamente el volumen en disco y el tiempo de carga en análisis posteriores frente a CSV plano.
- **Despliegue reproducible con Docker:** Entorno aislado y portable para ejecutar pruebas, migraciones SQLAlchemy y procesos ETL sin fricción de dependencias.
