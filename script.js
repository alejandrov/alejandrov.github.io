'use strict';
// Project content shared by the detail dialog and search.
const projects = [
    {
        "title": "Aqua Vivant",
        "description": "Plataforma inmobiliaria para explorar propiedades, gestionar solicitudes de contacto y centralizar la experiencia comercial con automatización, CRM y asistencia basada en IA.",
        "impact": "Enfoque: Plataforma inmobiliaria para explorar propiedades, gestionar solicitudes de contacto y centralizar la experiencia comercial con automatización, CRM y asistencia basada en IA.",
        "image": "assets/aqua-vivant-card.jpg",
        "url": "https://ia.aquavivant.com/",
        "tech": [
            "React",
            "Material UI",
            "CRM",
            "IA"
        ],
        "slug": "aqua-vivant"
    },
    {
        "title": "Palante Ganado",
        "description": "Plataforma integral para la administración digital de ganado en ranchos. Permite el seguimiento en tiempo real del inventario, registro de movimientos y generación de reportes detallados para optimizar la gestión ganadera.",
        "impact": "Enfoque: Plataforma integral para la administración digital de ganado en ranchos. Permite el seguimiento en tiempo real del inventario, registro de movimientos y generación de reportes detallados para optimizar la gestión ganadera.",
        "image": "assets/palanteganado-card.jpg",
        "url": "https://palanteganado.com/",
        "tech": [
            "React",
            "Node.js",
            "MongoDB",
            "Stripe"
        ],
        "slug": "palante-ganado"
    },
    {
        "title": "Ventanilla Digital",
        "description": "Plataforma innovadora para la creación y gestión de trámites gubernamentales en línea. Facilita el acceso a servicios públicos, reduce tiempos de espera y mejora la eficiencia en procesos administrativos.",
        "impact": "Enfoque: Una plataforma para crear y gestionar trámites gubernamentales desde un portal digital.",
        "image": "assets/ventanilla-card.jpg",
        "url": "http://cancun-digital.mx/",
        "tech": [
            "Vue.js",
            "Express",
            "PostgreSQL"
        ],
        "slug": "ventanilla-digital",
        "problem": "Hacer accesibles los trámites y organizar su gestión en línea.",
        "solution": "Una plataforma para crear y gestionar trámites gubernamentales desde un portal digital."
    },
    {
        "title": "Ventanilla Digital Monterrey",
        "description": "Nueva versión de la plataforma para gestión digital de trámites municipales, con automatización, seguimiento de solicitudes y herramientas de atención ciudadana impulsadas por IA.",
        "impact": "Enfoque: Nueva versión de la plataforma para gestión digital de trámites municipales, con automatización, seguimiento de solicitudes y herramientas de atención ciudadana impulsadas por IA.",
        "image": "assets/ventanilla-monterrey-card.jpg",
        "url": "https://ventanilladigital.monterrey.gob.mx/",
        "tech": [
            "React",
            "IA",
            "Gobierno Digital",
            "Automatización"
        ],
        "slug": "ventanilla-digital-monterrey"
    },
    {
        "title": "Sistema MatIAs",
        "description": "Bot inteligente para WhatsApp con integración de Gemini para respuestas automáticas, procesamiento de lenguaje natural y automatización de procesos de negocio.",
        "impact": "Enfoque: Bot inteligente para WhatsApp con integración de Gemini para respuestas automáticas, procesamiento de lenguaje natural y automatización de procesos de negocio.",
        "image": "assets/matias-card.jpg",
        "url": "http://matias.gobierno-digital.mx/",
        "tech": [
            "Node.js",
            "Gemini API",
            "WhatsApp API",
            "Socket.io",
            "MongoDB"
        ],
        "slug": "sistema-matias"
    },
    {
        "title": "Garner System 3.0",
        "description": "Nueva versión del sistema para planificación, priorización y entrega de resultados con IA. Integra seguimiento operativo, tableros de control y flujos de trabajo para gobiernos municipales.",
        "impact": "Enfoque: Nueva versión del sistema para planificación, priorización y entrega de resultados con IA. Integra seguimiento operativo, tableros de control y flujos de trabajo para gobiernos municipales.",
        "image": "assets/garner-ia-card.jpg",
        "url": "https://monterrey.garner-ia.com/",
        "tech": [
            "React",
            "IA",
            "Dashboards",
            "Gobierno Digital"
        ],
        "slug": "garner-system"
    },
    {
        "title": "Agentecitas",
        "description": "Agente conversacional para WhatsApp que automatiza la atención, agenda citas, gestiona servicios y centraliza el seguimiento operativo de negocios con asistencia inteligente.",
        "impact": "Enfoque: Un agente conversacional para atención, agenda de citas y seguimiento de servicios.",
        "image": "assets/agentecitas-card.jpg",
        "url": "https://agentecitas.up.railway.app/",
        "tech": [
            "React",
            "WhatsApp",
            "IA",
            "CRM"
        ],
        "slug": "agentecitas",
        "problem": "Atender consultas y coordinar citas dentro de las conversaciones de WhatsApp.",
        "solution": "Un agente conversacional para atención, agenda de citas y seguimiento de servicios."
    },
    {
        "title": "Aguacatin",
        "description": "Plataforma innovadora para conectar distribuidores de pañales, permitiendo comparar precios y ofertas en tiempo real. Facilita la distribución eficiente y el acceso a mejores oportunidades de negocio.",
        "impact": "Enfoque: Plataforma innovadora para conectar distribuidores de pañales, permitiendo comparar precios y ofertas en tiempo real. Facilita la distribución eficiente y el acceso a mejores oportunidades de negocio.",
        "image": "assets/aguacatin-card.jpg",
        "url": "https://aguacatin.com/",
        "tech": [
            "React",
            "Node.js",
            "MongoDB",
            "Express"
        ],
        "slug": "aguacatin"
    },
    {
        "title": "SMARThub",
        "description": "Plataforma de gestión interna que centraliza clientes, proyectos, tableros de trabajo, calendario y recursos para coordinar equipos y dar seguimiento a la operación diaria.",
        "impact": "Enfoque: Un espacio de gestión que reúne clientes, tableros, calendario y recursos.",
        "image": "assets/smarthub-card.jpg",
        "url": "https://scshub.up.railway.app/",
        "tech": [
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        ],
        "slug": "smarthub",
        "problem": "Coordinar clientes, proyectos y tareas sin perder el contexto del trabajo.",
        "solution": "Un espacio de gestión que reúne clientes, tableros, calendario y recursos."
    },
    {
        "title": "Volta Fintech",
        "description": "Plataforma web para una fintech empresarial que presenta soluciones de pagos, automatización e inteligencia artificial, con una experiencia digital orientada a clientes y a la gestión comercial.",
        "impact": "Enfoque: conectar soluciones financieras y herramientas digitales con las necesidades de cada negocio.",
        "image": "assets/volta-fintech-card.jpg",
        "url": "https://voltafintech.com/",
        "tech": [
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        ],
        "slug": "volta-fintech",
        "problem": "Presentar de manera clara soluciones financieras y tecnológicas para negocios con distintas necesidades.",
        "solution": "Una plataforma web que reúne información de pagos, soluciones de software y automatización, y facilita el contacto para solicitar una propuesta comercial."
    },
    {
        "title": "Kronos IA",
        "description": "Plataforma SaaS de gestión de jornada laboral para empresas, con registro de asistencia, planificación de horarios, incidencias, documentación y asistencia inteligente para apoyar decisiones.",
        "impact": "Enfoque: centralizar la gestión del tiempo y los registros laborales con una experiencia diferenciada por perfil.",
        "image": "assets/kronos-ia-card.jpg",
        "url": "https://kronos-ia.com/",
        "tech": [
            "React",
            "Node.js",
            "MongoDB",
            "PWA"
        ],
        "slug": "kronos-ia",
        "problem": "Organizar asistencia, horarios y evidencias de jornada cuando las empresas tienen equipos y centros de trabajo diversos.",
        "solution": "Una plataforma que centraliza registros de jornada, planificación, seguimiento y documentación para facilitar la operación diaria."
    }
];
(() => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionPaused = reducedMotion.matches;
    let toastTimer;
    function toast(message) {
        const element = $('.toast');
        clearTimeout(toastTimer);
        element.textContent = message;
        element.hidden = false;
        toastTimer = setTimeout(() => { element.hidden = true; }, 4000);
    }
    function syncMotion() {
        document.documentElement.classList.toggle('motion-paused', motionPaused);
    }
    syncMotion();
    reducedMotion.addEventListener('change', event => { motionPaused = event.matches; syncMotion(); });
    $('#year').textContent = new Date().getFullYear();

    // Navigation and section progress.
    const menu = $('.nav-menu');
    const menuToggle = $('.menu-toggle');
    const setMenu = (open) => {
        menu.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a[href^="#"]').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', event => { if (!event.target.closest('.nav')) setMenu(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
    let scrollTick = false;
    function updateScroll() {
        const max = document.documentElement.scrollHeight - innerHeight;
        document.documentElement.style.setProperty('--progress', `${max > 0 ? (scrollY / max) * 100 : 0}%`);
        const section = $$('main section[id]').filter(item => item.getBoundingClientRect().top < 180).pop();
        $$('.nav-menu a').forEach(link => link.classList.toggle('active', !!section && link.hash === `#${section.id}`));
        scrollTick = false;
    }
    window.addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(updateScroll); } }, { passive: true });
    updateScroll();

    // Filtering keeps every project accessible in the HTML without JavaScript.
    const cards = $$('.project-card');
    $$('.filters button').forEach(button => button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        $$('.filters button').forEach(item => {
            const active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', String(active));
        });
        let count = 0;
        cards.forEach(card => {
            card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
            if (!card.hidden) count++;
        });
        $('.project-count').textContent = `MOSTRANDO ${String(count).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
        updateScroll();
    }));

    // Native dialogs provide focus trapping, Escape and focus restoration.
    const projectDialog = $('#project-dialog');
    const escapeHTML = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    function openProject(index) {
        const project = projects[index];
        if (!project) return;
        $('#project-dialog-body').innerHTML = `<img src="${project.image}" alt="Vista de ${escapeHTML(project.title)}" width="900" height="500"><div class="dialog-content"><h2 id="project-dialog-title">${escapeHTML(project.title)}</h2><p>${escapeHTML(project.description)}</p>${project.problem ? `<div class="case-summary"><h3>El problema</h3><p>${escapeHTML(project.problem)}</p><h3>La solución</h3><p>${escapeHTML(project.solution)}</p></div>` : ""}<div class="project-tech">${project.tech.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div><a class="text-link project-detail-link" href="proyectos/${project.slug}/">Ver caso y enlace para compartir ↗</a><a class="btn btn-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Explorar el sitio</a></div>`;
        projectDialog.showModal();
    }
    $$('[data-open-project]').forEach(button => button.addEventListener('click', () => openProject(Number(button.dataset.openProject))));
    $$('dialog').forEach(dialog => {
        $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const box = dialog.getBoundingClientRect();
            if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
        });
    });

    // A searchable command palette: Ctrl/Command K, arrows, Enter, Escape.
    const commandDialog = $('#command-dialog');
    const commandInput = $('#command-search');
    const commands = [
        { title: 'Inicio', type: 'SECCIÓN', target: '#home' },
        { title: 'Proceso de desarrollo · de tu idea a un sistema', type: 'SECCIÓN', target: '#process' },
        { title: 'Proyectos profesionales', type: 'SECCIÓN', target: '#projects' },
        { title: 'Sobre Alejandro', type: 'SECCIÓN', target: '#about' },
        { title: 'Servicios · desarrollo y consultoría', type: 'SECCIÓN', target: '#services' },
        { title: 'Laboratorio de agentes IA', type: 'LAB', target: '#lab' },
        { title: 'Stack técnico · tecnologías', type: 'SECCIÓN', target: '#skills' },
        { title: 'Experiencia profesional', type: 'SECCIÓN', target: '#experience' },
        { title: 'Educación · formación académica', type: 'SECCIÓN', target: '#education', keywords: 'Universidad Autónoma de Zacatecas Ingeniero en Sistemas Computacionales 2002 2007' },
        { title: 'Contacto · iniciar un proyecto', type: 'SECCIÓN', target: '#contact' },
        ...projects.map((project, index) => ({ title: project.title, type: 'PROYECTO', index, keywords: project.tech.join(' ') + ' ' + project.description })),
        ...$$('[data-service]').map(item => ({ title: item.dataset.service, type: 'SERVICIO', target: '#contact', service: item.dataset.service }))
    ];
    let selectedResult = 0;
    let filteredCommands = commands;
    const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    function renderCommands() {
        const query = normalize(commandInput.value.trim());
        filteredCommands = commands.filter(item => normalize(`${item.title} ${item.keywords || ''}`).includes(query));
        selectedResult = 0;
        const results = $('#command-results');
        results.replaceChildren();
        if (!filteredCommands.length) {
            const empty = document.createElement('p');
            empty.className = 'command-empty';
            empty.textContent = 'No hay coincidencias. Prueba con “IA”, “React” o “contacto”.';
            results.append(empty);
        }
        filteredCommands.forEach((command, index) => {
            const button = document.createElement('button');
            button.className = 'command-result' + (index === 0 ? ' selected' : '');
            button.innerHTML = `<small>${command.type}</small><span>${escapeHTML(command.title)}</span>`;
            button.addEventListener('click', () => executeCommand(command));
            results.append(button);
        });
    }
    function executeCommand(command) {
        if (!command) return;
        commandDialog.close();
        if (typeof command.index === 'number') openProject(command.index);
        else {
            if (command.service) prefillService(command.service);
            $(command.target).scrollIntoView({ behavior: motionPaused ? 'instant' : 'smooth' });
        }
    }
    function openCommands() {
        if (commandDialog.open) { commandDialog.close(); return; }
        if (projectDialog.open) projectDialog.close();
        commandInput.value = '';
        renderCommands();
        commandDialog.showModal();
        commandInput.focus();
    }
    $('.command-trigger').addEventListener('click', openCommands);
    commandInput.addEventListener('input', renderCommands);
    commandDialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!filteredCommands.length) return;
            selectedResult = (selectedResult + (event.key === 'ArrowDown' ? 1 : -1) + filteredCommands.length) % filteredCommands.length;
            const results = $$('.command-result');
            results.forEach((item, index) => item.classList.toggle('selected', index === selectedResult));
            results[selectedResult].scrollIntoView({ block: 'nearest' });
        } else if (event.key === 'Enter' && event.target === commandInput) {
            event.preventDefault();
            executeCommand(filteredCommands[selectedResult]);
        }
    });
    document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openCommands(); }
    });

    // A transparent, deterministic agent demo. No API and no claim of live AI.
    const missions = {
        appointments: {
            input: 'Hola, ¿tienen una cita disponible para mañana?',
            explanation: 'Identifico la intención de agendar, consulto los horarios disponibles y propongo opciones antes de confirmar la cita.',
            logs: ['> intención detectada: agendar_cita', '> consultando calendario de ejemplo…', '> opciones encontradas · esperando confirmación'],
            output: 'En este ejemplo hay espacio a las 10:00 y a las 16:30. ¿Cuál prefieres? La cita se registra solo después de tu confirmación.'
        },
        government: {
            input: '¿Qué necesito para solicitar una licencia de funcionamiento?',
            explanation: 'Reconozco el trámite, consulto una base de requisitos y organizo los siguientes pasos para la persona solicitante.',
            logs: ['> intención detectada: consultar_trámite', '> consultando catálogo de ejemplo…', '> guía preparada · validación humana disponible'],
            output: 'Te mostraría los requisitos del catálogo municipal y el enlace de solicitud. Si tu caso requiere revisión, lo canalizaría al área correspondiente. Los requisitos dependen del municipio.'
        },
        leads: {
            input: 'Busco una propiedad para invertir. Mi presupuesto es de 2 millones.',
            explanation: 'Extraigo necesidades y presupuesto, consulto el inventario y preparo el contexto para que el equipo comercial continúe.',
            logs: ['> intención detectada: inversión_inmobiliaria', '> conectando inventario y CRM de ejemplo…', '> lead estructurado · listo para seguimiento'],
            output: 'Anoto tu presupuesto de $2 millones y el objetivo de inversión. ¿En qué zona buscas? Con ese dato puedo filtrar opciones y preparar el seguimiento con un asesor.'
        }
    };
    let missionKey = 'appointments';
    let demoGeneration = 0;
    const runButton = $('#run-demo');
    function selectMission(key) {
        missionKey = key;
        demoGeneration++;
        const mission = missions[key];
        $$('.lab-options button').forEach(button => {
            const active = button.dataset.mission === key;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        $('#lab-input').textContent = mission.input;
        $('#lab-output').textContent = mission.explanation;
        $('#lab-log').textContent = '> flujo listo para ejecutar_';
        $$('.pipeline-node').forEach(node => node.classList.remove('running', 'done'));
        runButton.disabled = false;
        runButton.innerHTML = 'Ejecutar simulación <span aria-hidden="true">▶</span>';
    }
    $$('.lab-options button').forEach(button => button.addEventListener('click', () => selectMission(button.dataset.mission)));
    runButton.addEventListener('click', async () => {
        const generation = ++demoGeneration;
        const mission = missions[missionKey];
        const nodes = $$('.pipeline-node');
        runButton.disabled = true;
        runButton.textContent = 'Ejecutando…';
        $('#lab-output').textContent = 'Procesando el flujo de ejemplo…';
        $('#lab-log').textContent = '';
        nodes.forEach(node => node.classList.remove('running', 'done'));
        for (let i = 0; i < nodes.length; i++) {
            if (generation !== demoGeneration) return;
            nodes[i].classList.add('running');
            $('#lab-log').textContent = mission.logs.slice(0, i + 1).join('\n');
            await new Promise(resolve => setTimeout(resolve, motionPaused ? 60 : 650));
            if (generation !== demoGeneration) return;
            nodes[i].classList.remove('running');
            nodes[i].classList.add('done');
        }
        $('#lab-output').textContent = mission.output;
        runButton.disabled = false;
        runButton.innerHTML = 'Repetir simulación <span aria-hidden="true">↻</span>';
    });

    // Contact preserves the existing Formspree destination; no submissions on load.
    function prefillService(service) {
        const message = $('#message');
        if (!message.value.trim()) message.value = `Me interesa ${service.toLowerCase()}. Mi proyecto consiste en: `;
    }
    $('#copy-email').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText('alejandrovillarroel@gmail.com'); toast('Email copiado. ¡Hablemos!'); }
        catch { toast('Mi email: alejandrovillarroel@gmail.com'); }
    });
    const form = $('.contact-form');
    form.addEventListener('submit', async event => {
        event.preventDefault();
        const status = $('.form-status');
        const button = $('button[type="submit"]', form);
        const name = $('#name');
        const message = $('#message');
        status.className = 'form-status';
        if (!name.value.trim() || !message.value.trim()) {
            status.textContent = 'Completa tu nombre y describe tu proyecto.';
            status.classList.add('error');
            (!name.value.trim() ? name : message).focus();
            return;
        }
        if (button.disabled) return;
        button.disabled = true;
        button.textContent = 'Enviando tu idea…';
        status.textContent = 'Enviando mensaje…';
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: controller.signal });
            if (!response.ok) throw new Error('Submission failed');
            form.reset();
            status.textContent = '¡Mensaje enviado! Te contactaré pronto para hablar de tu proyecto.';
            status.classList.add('success');
        } catch {
            status.textContent = 'No se pudo enviar. Tu mensaje sigue aquí; intenta de nuevo o escríbeme a alejandrovillarroel@gmail.com.';
            status.classList.add('error');
        } finally {
            clearTimeout(timeout);
            button.disabled = false;
            button.innerHTML = 'Hablemos de tu proyecto';
        }
    });
})();
