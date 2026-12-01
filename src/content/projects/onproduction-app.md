---
title: "OnProduction App"
summary: "Plataforma de gestión y analítica productiva para estandarizar flujos operativos, control de calidad y métricas de rendimiento en planta."
category: "Operations & Data Engineering"
stack: ["Python", "SQL", "PostgreSQL", "Docker", "ETL", "BI"]
repo_url: "https://github.com/YurgenMg/OnProduction_App"
demo_url: ""
featured: true
key_metrics:
  - label: "Trazabilidad"
    value: "End-to-End"
  - label: "Cumplimiento QA"
    value: "100%"
  - label: "Arquitectura"
    value: "Modular"
order: 3
---

### Contexto del Problema

Los procesos de control operativo y registro de producción dependían de bitácoras desconectadas, dificultando la auditoría de cumplimiento, la detección temprana de desviaciones en línea y la consolidación histórica para gerencia.

### Arquitectura & Solución Técnica

Se estructuró una aplicación orientada a datos con separación clara entre captura operativa, validación de esquema y capa analítica:

- **Validación Estricta de Datos:** Contratos de entrada tipados para garantizar integridad referencial antes de persistir eventos de producción.
- **Persistencia Relacional & Consultas Analíticas:** Modelo normalizado en SQL optimizado para agregaciones diarias de rendimiento, tiempos muertos y tasa de defectos.
- **Empaquetado Portable:** Configuración lista para entornos reproducibles, facilitando pruebas automatizadas e integración continua.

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

- **Estandarización de registros operativos** eliminando errores de digitación manual y duplicidad de lotes.
- **Disponibilidad inmediata de indicadores de calidad y rendimiento** por turno y línea operativa.
- **Base escalable para automatización de alertas** ante caídas de rendimiento o desviaciones de estándar.
