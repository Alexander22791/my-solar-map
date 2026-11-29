const PANEL_WATTS = 400;
const EFFICIENCY = 0.8;
// Traduzioni: per aggiungere una lingua basta copiare il blocco "it" e tradurre i testi.
const I18N = {
    it: {
        docTitle: 'Solar Map | OutOfTheGrid – Quanti pannelli solari ti servono',
        metaDesc: 'Calcola quanti pannelli solari ti servono nella tua città, con i dati reali di irraggiamento.',
        title: 'Calcolo impianto solare', subtitle: 'Dati reali della tua città', region: 'Località', noCity: 'SCEGLI UNA CITTÀ',
        target: 'Energia da produrre al giorno', strategy: 'Dimensionamento per:',
        optAnnual: 'Media Annuale (Standard)', optWinter: 'Copertura Dicembre (Invernale)',
        irradiance: 'Sole medio al giorno', irrUnit: 'kWh/m² al giorno', peak: 'Potenza impianto', panels: 'Pannelli', panelsUnit: 'da 400 W',
        seasonal: 'Estate e inverno', june: 'Giugno (Max)', dec: 'Dicembre (Min)', tech: 'Consiglio Tecnico', tilt: 'Inclinazione consigliata:',
        ctaTitle: 'Vuoi realizzarlo davvero?',
        ctaText: 'Nella community di OutOfTheGrid trovi chi ha già un impianto, i negozi e gli installatori della tua zona e persone con cui confrontarti.',
        ctaBtn: 'Entra nella community', ctaNotePre: "La community sta partendo da Cagliari. Sei di un'altra città?",
        ctaLink: 'Iscriviti alla newsletter', ctaNotePost: 'per sapere quando arriva da te.',
        history: 'Ricerche recenti', search: 'Cerca Località', placeholder: 'Es. Cagliari, Roma...', download: 'Scarica il report (.txt)', cityLabel: 'Città',
        mapLibMissing: 'La libreria della mappa non è stata caricata. Controlla la connessione e ricarica la pagina.',
        mapLoadError: 'La mappa o alcuni suoi dati non sono riusciti a caricarsi. Verifica la connessione e riprova.',
        mapInitError: 'Impossibile inizializzare la mappa. Ricarica la pagina; se il problema continua, riprova più tardi.',
        enterCity: 'Inserisci il nome di una città per avviare la ricerca.',
        cityNotFound: 'Città non trovata. Controlla il nome e riprova.',
        badGeo: 'La risposta della ricerca della località non è valida. Riprova tra poco.',
        incompleteData: 'I dati solari ricevuti sono incompleti. Riprova più tardi.',
        noIrr: 'I dati di irraggiamento non consentono di calcolare il dimensionamento. Riprova con un’altra località.',
        unexpected: 'Si è verificato un problema imprevisto durante il recupero dei dati. Riprova più tardi.',
        genericErr: 'Errore nel recupero dei dati. Riprova più tardi.',
        reportFirst: 'Esegui prima un calcolo per scaricare il report.',
        svcGeo: 'ricerca località', svcSolar: 'dati solari',
        svcUnreachable: 'Non riesco a raggiungere il servizio ({service}). Controlla la connessione e riprova.',
        svcInvalid: 'Il servizio ({service}) ha inviato una risposta non valida. Riprova più tardi.',
        svc429: 'Il servizio ({service}) è momentaneamente molto richiesto. Attendi qualche minuto e riprova.',
        svc5xx: 'Il servizio ({service}) è temporaneamente non disponibile. Riprova più tardi.',
        svcErr: 'Il servizio ({service}) ha risposto con un errore ({status}). Riprova più tardi.',
        rTitle: 'OUTOFTHEGRID SOLAR MAP - REPORT', rCity: 'Città', rStrategy: 'Strategia', rWinter: 'Copertura invernale', rAnnual: 'Media annuale',
        rTarget: 'Obiettivo giornaliero', rResults: 'RISULTATI', rPeak: 'Potenza di picco', rPanels: 'Numero pannelli (400 W)', rUnits: 'pz',
        rTilt: 'Inclinazione consigliata', rIrr: 'IRRAGGIAMENTO MEDIO GIORNALIERO (kWh/m²)', rAvg: 'Media annuale', rJune: 'Picco giugno', rDec: 'Minimo dicembre',
        rDate: 'Report generato il', rCta: 'Vuoi realizzarlo? Entra nella community', rFile: 'Report_Solar',
    },
    en: {
        docTitle: 'Solar Map | OutOfTheGrid – How many solar panels you need',
        metaDesc: 'Find out how many solar panels you need in your city, using real solar irradiance data.',
        title: 'Solar system calculator', subtitle: 'Real data for your city', region: 'Location', noCity: 'CHOOSE A CITY',
        target: 'Energy to produce per day', strategy: 'Size for:',
        optAnnual: 'Annual average (standard)', optWinter: 'December coverage (winter)',
        irradiance: 'Average daily sun', irrUnit: 'kWh/m² per day', peak: 'System size', panels: 'Panels', panelsUnit: '400 W each',
        seasonal: 'Summer and winter', june: 'June (max)', dec: 'December (min)', tech: 'Technical tip', tilt: 'Recommended tilt:',
        ctaTitle: 'Want to actually build it?',
        ctaText: "In the OutOfTheGrid community you'll find people who already have a system, local shops and installers, and people to share ideas with.",
        ctaBtn: 'Join the community', ctaNotePre: 'The community is starting in Cagliari, Italy. Live somewhere else?',
        ctaLink: 'Sign up for the newsletter (in Italian)', ctaNotePost: 'to find out when it reaches you.',
        history: 'Recent searches', search: 'Search location', placeholder: 'E.g. Cagliari, London...', download: 'Download report (.txt)', cityLabel: 'City',
        mapLibMissing: "The map library didn't load. Check your connection and reload the page.",
        mapLoadError: "The map or some of its data couldn't load. Check your connection and try again.",
        mapInitError: "The map couldn't start. Reload the page; if the problem persists, try again later.",
        enterCity: 'Enter a city name to start searching.',
        cityNotFound: 'City not found. Check the name and try again.',
        badGeo: 'The location search returned an invalid response. Try again shortly.',
        incompleteData: 'The solar data received is incomplete. Try again later.',
        noIrr: "The irradiance data doesn't allow a calculation. Try another location.",
        unexpected: 'An unexpected problem occurred while fetching the data. Try again later.',
        genericErr: 'Error fetching the data. Try again later.',
        reportFirst: 'Run a calculation first to download the report.',
        svcGeo: 'location search', svcSolar: 'solar data',
        svcUnreachable: "Can't reach the {service} service. Check your connection and try again.",
        svcInvalid: 'The {service} service sent an invalid response. Try again later.',
        svc429: 'The {service} service is busy right now. Wait a few minutes and try again.',
        svc5xx: 'The {service} service is temporarily unavailable. Try again later.',
        svcErr: 'The {service} service returned an error ({status}). Try again later.',
        rTitle: 'OUTOFTHEGRID SOLAR MAP - REPORT', rCity: 'City', rStrategy: 'Strategy', rWinter: 'Winter coverage', rAnnual: 'Annual average',
        rTarget: 'Daily target', rResults: 'RESULTS', rPeak: 'Peak power', rPanels: 'Number of panels (400 W)', rUnits: 'pcs',
        rTilt: 'Recommended tilt', rIrr: 'AVERAGE DAILY IRRADIANCE (kWh/m²)', rAvg: 'Annual average', rJune: 'June peak', rDec: 'December minimum',
        rDate: 'Report generated on', rCta: 'Want to build it? Join the community', rFile: 'Solar_Report',
    },
    es: {
        docTitle: 'Solar Map | OutOfTheGrid – Cuántos paneles solares necesitas',
        metaDesc: 'Calcula cuántos paneles solares necesitas en tu ciudad, con datos reales de irradiación.',
        title: 'Cálculo de instalación solar', subtitle: 'Datos reales de tu ciudad', region: 'Ubicación', noCity: 'ELIGE UNA CIUDAD',
        target: 'Energía a producir al día', strategy: 'Dimensionar para:',
        optAnnual: 'Media anual (estándar)', optWinter: 'Cobertura de diciembre (invierno)',
        irradiance: 'Sol medio al día', irrUnit: 'kWh/m² al día', peak: 'Potencia de la instalación', panels: 'Paneles', panelsUnit: 'de 400 W',
        seasonal: 'Verano e invierno', june: 'Junio (máx.)', dec: 'Diciembre (mín.)', tech: 'Consejo técnico', tilt: 'Inclinación recomendada:',
        ctaTitle: '¿Quieres hacerlo realidad?',
        ctaText: 'En la comunidad de OutOfTheGrid encontrarás a quien ya tiene una instalación, las tiendas e instaladores de tu zona y personas con quienes compartir ideas.',
        ctaBtn: 'Únete a la comunidad', ctaNotePre: 'La comunidad está empezando en Cagliari (Italia). ¿Vives en otra ciudad?',
        ctaLink: 'Suscríbete al boletín (en italiano)', ctaNotePost: 'para saber cuándo llega a tu zona.',
        history: 'Búsquedas recientes', search: 'Buscar ubicación', placeholder: 'Ej. Cagliari, Madrid...', download: 'Descargar informe (.txt)', cityLabel: 'Ciudad',
        mapLibMissing: 'La biblioteca del mapa no se ha cargado. Comprueba la conexión y recarga la página.',
        mapLoadError: 'No se ha podido cargar el mapa o algunos de sus datos. Comprueba la conexión e inténtalo de nuevo.',
        mapInitError: 'No se ha podido iniciar el mapa. Recarga la página; si el problema continúa, inténtalo más tarde.',
        enterCity: 'Escribe el nombre de una ciudad para empezar la búsqueda.',
        cityNotFound: 'Ciudad no encontrada. Revisa el nombre e inténtalo de nuevo.',
        badGeo: 'La búsqueda de la ubicación ha devuelto una respuesta no válida. Inténtalo de nuevo en un momento.',
        incompleteData: 'Los datos solares recibidos están incompletos. Inténtalo más tarde.',
        noIrr: 'Los datos de irradiación no permiten calcular la instalación. Prueba con otra ubicación.',
        unexpected: 'Se ha producido un problema inesperado al obtener los datos. Inténtalo más tarde.',
        genericErr: 'Error al obtener los datos. Inténtalo más tarde.',
        reportFirst: 'Haz primero un cálculo para descargar el informe.',
        svcGeo: 'búsqueda de ubicación', svcSolar: 'datos solares',
        svcUnreachable: 'No se puede acceder al servicio ({service}). Comprueba la conexión e inténtalo de nuevo.',
        svcInvalid: 'El servicio ({service}) ha enviado una respuesta no válida. Inténtalo más tarde.',
        svc429: 'El servicio ({service}) está muy solicitado en este momento. Espera unos minutos e inténtalo de nuevo.',
        svc5xx: 'El servicio ({service}) no está disponible temporalmente. Inténtalo más tarde.',
        svcErr: 'El servicio ({service}) ha respondido con un error ({status}). Inténtalo más tarde.',
        rTitle: 'OUTOFTHEGRID SOLAR MAP - INFORME', rCity: 'Ciudad', rStrategy: 'Estrategia', rWinter: 'Cobertura de invierno', rAnnual: 'Media anual',
        rTarget: 'Objetivo diario', rResults: 'RESULTADOS', rPeak: 'Potencia pico', rPanels: 'Número de paneles (400 W)', rUnits: 'uds.',
        rTilt: 'Inclinación recomendada', rIrr: 'IRRADIACIÓN MEDIA DIARIA (kWh/m²)', rAvg: 'Media anual', rJune: 'Pico de junio', rDec: 'Mínimo de diciembre',
        rDate: 'Informe generado el', rCta: '¿Quieres hacerlo? Únete a la comunidad', rFile: 'Informe_Solar',
    },
};
const LANGS = Object.keys(I18N);
const LOCALES = { it: 'it-IT', en: 'en-GB', es: 'es-ES' };

// Lingua: ?lang= nell'indirizzo, poi quella scelta in passato, poi quella del browser, altrimenti italiano.
function detectLang() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
        const saved = localStorage.getItem('solarLang');
        if (LANGS.includes(saved)) return saved;
    } catch (error) { /* localStorage non disponibile */ }
    const browser = (navigator.language || 'it').slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : 'it';
}

let lang = detectLang();

function t(key, vars = {}) {
    const text = (I18N[lang] && I18N[lang][key]) ?? I18N.it[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = t('docTitle');
    document.getElementById('meta-desc')?.setAttribute('content', t('metaDesc'));
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.getElementById('city-input')?.setAttribute('aria-label', t('cityLabel'));
    if (!currentData) document.getElementById('city-name').textContent = t('noCity');
    document.querySelectorAll('.lang-btn').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
}

function setLanguage(newLang) {
    if (!LANGS.includes(newLang)) return;
    lang = newLang;
    try { localStorage.setItem('solarLang', lang); } catch (error) { /* localStorage non disponibile */ }
    applyLanguage();
    clearStatus();
}

let map, marker, currentData = null;
const statusMessage = document.getElementById('status-message');
const mapMessage = document.getElementById('map-message');

function readSearchHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem('solarHistory') || '[]');
        return Array.isArray(saved) ? saved.filter((city) => typeof city === 'string') : [];
    } catch (error) {
        console.warn('Impossibile leggere la cronologia locale:', error);
        return [];
    }
}

let searchHistory = readSearchHistory();

function showStatus(message) {
    statusMessage.textContent = message;
    statusMessage.hidden = false;
}

function clearStatus() {
    statusMessage.textContent = '';
    statusMessage.hidden = true;
}

function showMapError(key) {
    mapMessage.dataset.i18n = key; // così il messaggio cambia lingua insieme al resto
    mapMessage.textContent = t(key);
    mapMessage.hidden = false;
}

function initialize() {
    if (typeof maplibregl === 'undefined') {
        showMapError('mapLibMissing');
    } else {
        try {
            map = new maplibregl.Map({
                container: 'map',
                style: 'https://tiles.openfreemap.org/styles/liberty',
                center: [12.5674, 41.8719],
                zoom: 6,
            });
            map.addControl(new maplibregl.NavigationControl(), 'top-right');

            map.on('load', () => {
                map.resize();
                mapMessage.hidden = true;
            });
            map.on('error', (event) => {
                console.error('Errore MapLibre/OpenFreeMap:', event.error || event);
                showMapError('mapLoadError');
            });

            // Ricalcola le dimensioni dopo il layout iniziale e quando cambia la finestra.
            window.setTimeout(() => map?.resize(), 300);
            window.addEventListener('resize', () => map?.resize());
        } catch (error) {
            console.error('Errore durante l’inizializzazione della mappa:', error);
            showMapError('mapInitError');
        }
    }

    applyLanguage();
    document.querySelectorAll('.lang-btn').forEach((btn) => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
    updateHistoryUI();

    document.getElementById('calc-btn').addEventListener('click', submitCity);
    document.getElementById('city-input').addEventListener('keydown', (event) => {
        if (event.key === 'Enter') submitCity();
    });
    document.getElementById('target-kwh').addEventListener('change', refreshCalculation);
    document.getElementById('calc-strategy').addEventListener('change', refreshCalculation);
    document.getElementById('download-report').addEventListener('click', downloadReport);
}

function submitCity() {
    const cityValue = document.getElementById('city-input').value.trim();
    if (!cityValue) {
        showStatus(t('enterCity'));
        return;
    }
    startNewCalculation(cityValue);
}

async function fetchJson(url, service) {
    let response;
    try {
        response = await fetch(url);
    } catch (error) {
        throw new Error(t('svcUnreachable', { service: t(service) }));
    }

    if (!response.ok) throw new Error(apiErrorMessage(response.status, service));

    try {
        return await response.json();
    } catch (error) {
        throw new Error(t('svcInvalid', { service: t(service) }));
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
} else {
    initialize();
}

function refreshCalculation() {
    if (currentData) startNewCalculation(currentData.name, true);
}

// Parametro isRefresh per evitare di pulire l'input o duplicare cronologia durante i cambi target
async function startNewCalculation(city, isRefresh = false) {
    if (!city) return;

    clearStatus();

    const targetKwh = parseFloat(document.getElementById('target-kwh').value);
    const strategy = document.getElementById('calc-strategy').value;

    try {
        const geoData = await fetchJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${lang}&format=json`, 'svcGeo');
        if (!Array.isArray(geoData.results) || geoData.results.length === 0) {
            showStatus(t('cityNotFound'));
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || !name) {
            throw new Error(t('badGeo'));
        }

        const data = await fetchJson(`https://archive-api.open-meteo.com/v1/archive?latitude=${latitude}&longitude=${longitude}&start_date=2023-01-01&end_date=2023-12-31&daily=shortwave_radiation_sum&timezone=auto`, 'svcSolar');
        const radiation = data.daily?.shortwave_radiation_sum;
        if (!Array.isArray(radiation) || radiation.length < 365 || radiation.some((value) => !Number.isFinite(value))) {
            throw new Error(t('incompleteData'));
        }

        // Calcoli medie
        const annualSum = radiation.reduce((a, b) => a + b, 0);
        const avgIrr = (annualSum / 365 / 3.6);
        const decAvg = (radiation.slice(334, 365).reduce((a,b)=>a+b,0) / 31 / 3.6);
        const juneAvg = (radiation.slice(151, 181).reduce((a,b)=>a+b,0) / 30 / 3.6);

        // Strategia di dimensionamento
        const referenceIrr = (strategy === 'winter') ? decAvg : avgIrr;
        if (!Number.isFinite(referenceIrr) || referenceIrr <= 0) {
            throw new Error(t('noIrr'));
        }
        
        const kwp = targetKwh / referenceIrr / EFFICIENCY;
        const panels = Math.ceil((kwp * 1000) / PANEL_WATTS);
        const tilt = Math.round(latitude * 0.76 + 3.1);

        // Salvataggio dati per report
        currentData = { name, avgIrr, decAvg, juneAvg, kwp, panels, targetKwh, tilt, strategy };

        // Aggiornamento UI
        document.getElementById('city-name').innerText = name.toUpperCase();
        document.getElementById('irradiance-val').innerText = avgIrr.toFixed(2);
        document.getElementById('peak-power-val').innerText = kwp.toFixed(2);
        document.getElementById('panels-count').innerText = panels;
        document.getElementById('june-val').innerText = juneAvg.toFixed(2);
        document.getElementById('dec-val').innerText = decAvg.toFixed(2);
        document.getElementById('tilt-val').innerText = tilt + "°";
        const cta = document.getElementById('community-cta');
        if (cta) cta.hidden = false;

        // Gestione Mappa
        if (map) {
            if (marker) marker.remove();
            map.flyTo({ center: [longitude, latitude], zoom: 11 });
            marker = new maplibregl.Marker()
                .setLngLat([longitude, latitude])
                .setPopup(new maplibregl.Popup().setText(name))
                .addTo(map);
            marker.togglePopup();
        }

        // Pulizia e cronologia
        if (!isRefresh) {
            document.getElementById('city-input').value = "";
            addToHistory(name);
        }
        clearStatus();

    } catch (err) { 
        console.error('Errore nel calcolo Solar Map:', err);
        showStatus(err instanceof TypeError
            ? t('unexpected')
            : err.message || t('genericErr'));
    }
}

function apiErrorMessage(status, service) {
    const name = t(service);
    if (status === 429) return t('svc429', { service: name });
    if (status >= 500) return t('svc5xx', { service: name });
    return t('svcErr', { service: name, status });
}

function downloadReport() {
    if (!currentData) {
        showStatus(t('reportFirst'));
        return;
    }
    
    const d = currentData;
    const text = [
        t('rTitle'),
        '---------------------------------',
        `${t('rCity')}: ${d.name}`,
        `${t('rStrategy')}: ${d.strategy === 'winter' ? t('rWinter') : t('rAnnual')}`,
        `${t('rTarget')}: ${d.targetKwh} kWh`,
        '',
        `${t('rResults')}:`,
        `- ${t('rPeak')}: ${d.kwp.toFixed(2)} kWp`,
        `- ${t('rPanels')}: ${d.panels} ${t('rUnits')}`,
        `- ${t('rTilt')}: ${d.tilt}°`,
        '',
        `${t('rIrr')}:`,
        `- ${t('rAvg')}: ${d.avgIrr.toFixed(2)}`,
        `- ${t('rJune')}: ${d.juneAvg.toFixed(2)}`,
        `- ${t('rDec')}: ${d.decAvg.toFixed(2)}`,
        '',
        `${t('rDate')}: ${new Date().toLocaleDateString(LOCALES[lang])}`,
        '',
        `${t('rCta')}: https://app.outofthegrid.it`,
        'Newsletter: https://outofthegrid.it',
        '',
    ].join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', `${t('rFile')}_${currentData.name}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function addToHistory(name) {
    if (!searchHistory.includes(name)) {
        searchHistory.unshift(name);
        if (searchHistory.length > 5) searchHistory.pop();
        try {
            localStorage.setItem('solarHistory', JSON.stringify(searchHistory));
        } catch (error) {
            console.warn('Impossibile salvare la cronologia locale:', error);
        }
        updateHistoryUI();
    }
}

function updateHistoryUI() {
    const container = document.getElementById('history-list');
    if(!container) return;
    container.innerHTML = '';
    searchHistory.forEach(city => {
        const btn = document.createElement('button');
        btn.className = "px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold hover:bg-slate-100 transition";
        btn.innerText = city.toUpperCase();
        btn.onclick = () => startNewCalculation(city);
        container.appendChild(btn);
    });
}