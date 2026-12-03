// Biblia de Auditoría — Familia ISO 9000
// Grupo 7 · UniSalamanca · Auditoría de Sistemas
//
// Nota del equipo: priorizamos filtrado en memoria + highlight ligero.
// Nada de frameworks para que funcione el día del examen sin dramas.

let FICHAS = [];
let normaActiva = 'all';
let queryActual = '';

// Palabras clave estratégicas del marco. Elegidas por cobertura,
// no por frecuencia bruta: cubren las 3 normas y los capítulos clave.
const PALABRAS_CLAVE = [
    // ISO 9001
    'contexto', 'partes interesadas', 'liderazgo', 'política de calidad',
    'riesgos', 'objetivos de calidad', 'competencia', 'información documentada',
    'diseño y desarrollo', 'proveedores externos', 'trazabilidad',
    'no conformidad', 'acción correctiva', 'auditoría interna',
    'revisión por la dirección', 'mejora continua', 'SGC', 'enfoque a procesos',
    // ISO 19011
    'principios de auditoría', 'programa de auditoría', 'plan de auditoría',
    'evidencia objetiva', 'hallazgo', 'muestreo', 'informe de auditoría',
    'competencia del auditor',
    // ISO/IEC 90003
    'ciclo de vida', 'requisitos del software', 'pruebas', 'gestión de cambios',
    'control de versiones'
];

const NORMA_CLASS = {
    'ISO 9001:2015': 'n9001',
    'ISO 19011:2018': 'n19011',
    'ISO/IEC 90003:2018': 'n90003'
};

async function cargarFichas() {
    try {
        const resp = await fetch('fichas.json');
        FICHAS = await resp.json();
    } catch (e) {
        console.error('No se pudieron cargar las fichas:', e);
        document.getElementById('cardsContainer').innerHTML =
            '<p style="padding:1rem; color:#a00;">Error al cargar fichas.json. ' +
            'Si abriste el archivo directamente, ejecuta un servidor local ' +
            '(ej. <code>python -m http.server</code>).</p>';
        return;
    }
    renderPalabrasClave();
    render();
}

function renderPalabrasClave() {
    const cloud = document.getElementById('keywordCloud');
    cloud.innerHTML = '';
    PALABRAS_CLAVE.forEach(kw => {
        const chip = document.createElement('button');
        chip.className = 'kw-chip';
        chip.textContent = kw;
        chip.onclick = () => buscarPorPalabra(kw);
        cloud.appendChild(chip);
    });
}

function buscarPorPalabra(kw) {
    const input = document.getElementById('searchInput');
    input.value = kw;
    queryActual = kw.toLowerCase();
    actualizarClearBtn();
    render();
    document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function actualizarClearBtn() {
    const btn = document.getElementById('clearBtn');
    if (queryActual) btn.classList.add('visible');
    else btn.classList.remove('visible');
}

function filtrar() {
    return FICHAS.filter(f => {
        if (normaActiva !== 'all' && f.norma !== normaActiva) return false;
        if (!queryActual) return true;
        const texto = (
            f.norma + ' ' +
            f.clausula + ' ' +
            f.titulo + ' ' +
            f.objetivo + ' ' +
            (f.evidencia || []).join(' ') + ' ' +
            (f.prueba || '') + ' ' +
            (f.riesgo || '') + ' ' +
            (f.tags || []).join(' ')
        ).toLowerCase();
        return texto.includes(queryActual);
    });
}

function marcar(texto) {
    if (!queryActual) return escapeHtml(texto);
    const regex = new RegExp('(' + queryActual.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return escapeHtml(texto).replace(regex, '<mark>$1</mark>');
}

function escapeHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function renderFicha(f) {
    const normaCls = NORMA_CLASS[f.norma] || 'n9001';
    const evidList = (f.evidencia || []).map(e => `<li>${marcar(e)}</li>`).join('');
    const tagsHtml = (f.tags || []).map(t =>
        `<span class="card-tag" onclick="buscarPorPalabra('${t.replace(/'/g, "\\'")}')">#${escapeHtml(t)}</span>`
    ).join('');

    return `
        <article class="ficha-card">
            <div class="card-head">
                <span class="norma-tag ${normaCls}">${escapeHtml(f.norma)}</span>
                <span class="card-id">#${String(f.id).padStart(3, '0')}</span>
            </div>
            <h3 class="card-title">${marcar(f.titulo)}</h3>
            <p class="card-clausula">Numeral ${escapeHtml(f.clausula)}</p>

            <div class="card-field">
                <div class="field-label">Objetivo de control</div>
                <p class="field-text">${marcar(f.objetivo)}</p>
            </div>

            <div class="card-field">
                <div class="field-label">Evidencia esperada</div>
                <ul class="evidence-list">${evidList}</ul>
            </div>

            <div class="card-field">
                <div class="field-label">Prueba / técnica recomendada</div>
                <p class="field-text">${marcar(f.prueba)}</p>
            </div>

            <div class="card-field">
                <div class="field-label">Riesgo asociado</div>
                <p class="field-text">${marcar(f.riesgo)}</p>
            </div>

            <div class="card-tags">${tagsHtml}</div>
        </article>
    `;
}

function render() {
    const resultados = filtrar();
    const cont = document.getElementById('cardsContainer');
    const empty = document.getElementById('emptyState');
    const count = document.getElementById('count');

    count.textContent = resultados.length;

    if (resultados.length === 0) {
        cont.innerHTML = '';
        empty.hidden = false;
    } else {
        empty.hidden = true;
        cont.innerHTML = resultados.map(renderFicha).join('');
    }
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    queryActual = '';
    actualizarClearBtn();
    render();
}

// Eventos
document.addEventListener('DOMContentLoaded', () => {
    cargarFichas();

    const input = document.getElementById('searchInput');
    input.addEventListener('input', (e) => {
        queryActual = e.target.value.toLowerCase().trim();
        actualizarClearBtn();
        render();
    });

    document.getElementById('clearBtn').onclick = clearSearch;

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.onclick = () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            normaActiva = chip.dataset.norma;
            render();
        };
    });

    // Atajo: tecla "/" enfoca el buscador
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== input) {
            e.preventDefault();
            input.focus();
        }
    });
});
