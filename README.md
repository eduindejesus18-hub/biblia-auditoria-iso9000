# Biblia de Auditoría de Sistemas — Familia ISO 9000

Aplicación web de consulta rápida para auditores sobre la familia ISO 9000:

- **ISO 9001:2015** — Sistemas de gestión de la calidad (SGC)
- **ISO 19011:2018** — Directrices para la auditoría de sistemas de gestión
- **ISO/IEC 90003:2018** — Aplicación de ISO 9001 al software

Proyecto para la asignatura **Auditoría de Sistemas (SEP078)** — Ingeniería de Sistemas — Corporación Universitaria Empresarial de Salamanca.

## Grupo 7

| Integrante | Rol en el proyecto |
|---|---|
| Mónica Tatiana Ebratt Ordoñez | Redacción de fichas ISO 19011 y 90003, revisión técnica |
| Eduin de Jesús Gándara Ariza | Redacción de fichas ISO 9001, desarrollo web, despliegue |

**Docente:** Mauricio Javier Bertel Domínguez
**Entrega:** 4 de diciembre de 2026

## Demo en vivo

👉 **https://eduindejesus18-hub.github.io/biblia-auditoria-iso9000/**

## Cómo ejecutar localmente

Como el proyecto carga `fichas.json` con `fetch`, necesita un servidor web mínimo (no se puede abrir el `index.html` con doble clic directamente por restricciones CORS en navegadores modernos).

**Opción 1 — Python (recomendada, no requiere instalación):**

```bash
git clone https://github.com/eduindejesus18-hub/biblia-auditoria-iso9000.git
cd biblia-auditoria-iso9000
python -m http.server 8000
```

Luego abrir en el navegador: http://localhost:8000

**Opción 2 — VSCode + Live Server:**
Abrir la carpeta en VSCode, instalar la extensión *Live Server* y hacer clic derecho sobre `index.html` → *Open with Live Server*.

**Opción 3 — Ya desplegado en GitHub Pages:** usar el enlace de arriba.

## Stack técnico

Decidimos un stack sin dependencias para garantizar que la app arranque sin fallos el día de la sustentación:

- HTML5 + CSS3 vanilla
- JavaScript sin frameworks
- `fichas.json` como fuente de datos (fácil de ampliar)
- GitHub Pages para despliegue

No usamos Node, ni build step, ni bundler. El repo se clona y se sirve.

## Estructura

```
biblia-auditoria-iso9000/
├── index.html      → Estructura y layout
├── styles.css      → Diseño sobrio tipo "cuaderno del auditor"
├── app.js          → Buscador, filtros y highlight
├── fichas.json     → 40 fichas de auditoría
└── README.md
```

## Funcionalidades

- **Buscador dinámico** en tiempo real sobre numeral, título, objetivo, evidencia, prueba, riesgo y tags.
- **Filtro por norma** (ISO 9001, 19011, 90003 o todas).
- **Índice interactivo de 30 palabras clave estratégicas** distribuidas entre las tres normas.
- **Highlight** de coincidencias en los resultados.
- **Atajo de teclado `/`** para enfocar el buscador rápidamente.
- **Click en tags** para búsqueda directa desde una ficha.

## Cobertura del marco

**40 fichas** distribuidas así:

| Norma | Fichas | Cláusulas cubiertas |
|---|---|---|
| ISO 9001:2015 | 24 | 4.1 a 10.3 (los 7 capítulos operativos) |
| ISO 19011:2018 | 9 | 4 (principios), 5 (programa), 6 (realización), 7 (competencia) |
| ISO/IEC 90003:2018 | 7 | 4, 7.5, 8.1-8.5, 9 (aplicación al software) |

Cada ficha incluye los **5 campos obligatorios** de la rúbrica: Numeral, Objetivo, Evidencia esperada, Prueba/técnica recomendada y Riesgo asociado.

## Decisiones de diseño

- **Fichas cortas y accionables:** evitamos copiar texto literal de la norma. Redactamos en voz propia pensando en lo que realmente necesita ver un auditor en campo.
- **Paleta por norma:** cada norma tiene un color distintivo (verde azulado, ámbar, púrpura) para orientar visualmente al auditor sin saturar.
- **Tipografía neutra** y sin iconografía decorativa — el foco es el contenido.
- **Sin modales ni pop-ups:** todo el contenido es visible en el mismo scroll para no interrumpir la consulta.

## Licencia

Material académico. Uso libre para fines educativos.

---

*Este README se actualizó el 3 de diciembre de 2026.*
