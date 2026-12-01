---
title: "mi-busqueda-laboral — Pipeline SSOT & IA"
summary: "Pipeline automatizado de búsqueda laboral LATAM con ingesta multi-portal, sanitización, Single Source of Truth (YAML a JSON Resume v1.0.0) y evaluación calibrada con Google Gemini."
category: "Data Engineering, Gobernanza SSOT & IA"
stack: ["Python", "YAML", "JSON Schema", "Google Gemini API", "GitHub Actions", "ETL"]
repo_url: "https://github.com/YurgenMg/mi-busqueda-laboral"
demo_url: ""
featured: true
diagram_id: "mi-busqueda-laboral"
methodology_note: "Métricas verificadas en la arquitectura del repositorio: 4 conectores activos en job_scraper/latam_aggregator.py, programación cron cada 6 horas en .github/workflows/auto_job_pipeline.yml y 72 suites de pruebas automatizadas en tests/."
key_metrics:
  - label: "Ingesta LATAM deduplicada"
    value: "4 fuentes"
  - label: "Orquestación CI/CD"
    value: "Cada 6 h"
  - label: "Pruebas y guardas SSOT"
    value: "72 suites"
order: 2
---

### Contexto del Problema

Gestionar la búsqueda de vacantes remotas en LATAM implica consultar múltiples portales heterogéneos, filtrar ofertas duplicadas o fuera de modalidad/idioma, proteger el flujo frente a texto oculto malicioso en descripciones externas y mantener sincronizado un perfil técnico único sin divergencias entre el archivo maestro y los documentos generados para sistemas ATS.

### Arquitectura & Solución Técnica

Se construyó un pipeline automatizado en Python orientado a **gobernanza del dato (SSOT)**, calidad en la ingesta y evaluación estructurada con IA:

- **Ingesta Multi-Portal y Sanitización (`job_scraper/latam_aggregator.py`):** Recolección desde **4 fuentes** (`Get on Board`, `Remotive`, `Torre` y `LinkedIn/Indeed` vía `python-jobspy`), limpieza determinista de HTML/caracteres invisibles mediante `tools/posting_guard.py` y deduplicación por llave canónica con `tools/job_key.py` y `tools/scrape_state.py`.
- **Single Source of Truth (`tools/sync_ssot.py`):** Conversión automatizada de `profile/profile_master.yaml` a **JSON Resume v1.0.0** con validación estricta mediante `jsonschema` (`profile/resume.schema.json`), garantizando consistencia documental.
- **Evaluación Calibrada con Google Gemini (`tools/gemini_processor.py`):** Pre-filtrado binario de rol, ubicación e idioma y evaluación estructurada por dimensiones, activando la adaptación documental cuando la vacante alcanza `score >= 80`.
- **CI/CD Autónomo (`.github/workflows/auto_job_pipeline.yml`):** Ejecución programada en GitHub Actions **cada 6 horas** (`0 */6 * * *`) con caché de estado (`seen_jobs.json`) y respaldo de **72 suites** de pruebas automatizadas.

```python
from pathlib import Path
import jsonschema
import yaml

def sincronizar_ssot(yaml_path: Path, schema: dict) -> dict:
    """Valida el perfil maestro YAML contra JSON Resume v1.0.0 antes de publicar."""
    perfil = yaml.safe_load(yaml_path.read_text(encoding="utf-8"))
    cv = perfil.get("cv", {})
    resume_doc = {
        "basics": {"name": cv["name"], "email": cv["email"], "url": cv["website"]},
        "meta": {"version": "v1.0.0"},
    }
    jsonschema.validate(instance=resume_doc, schema=schema)
    return resume_doc
```

### Impacto & Resultados

- **Cero divergencia entre perfil y entregables:** Toda experiencia, métrica y credencial nace del SSOT validado con JSON Schema v1.0.0.
- **Filtrado determinista previo a la IA:** Sanitización de HTML y deduplicación persistente antes de consumir cuota de evaluación con Gemini.
- **Operación continua verificada:** Orquestación automatizada cada 6 horas respaldada por 72 suites de pruebas de regresión e integridad.
