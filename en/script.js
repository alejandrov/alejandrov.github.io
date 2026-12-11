'use strict';
// Project content shared by the detail dialog and search.
const projects = [
    {
        "title": "Aqua Vivant",
        "description": "A real estate platform for exploring properties, managing contact requests, and centralizing the sales experience through automation, CRM, and AI assistance.",
        "impact": "Focus: A real estate platform for exploring properties, managing contact requests, and centralizing the sales experience through automation, CRM, and AI assistance.",
        "image": "../assets/aqua-vivant-card.jpg",
        "url": "https://ia.aquavivant.com/",
        "tech": [
            "React",
            "Material UI",
            "CRM",
            "AI"
        ],
        "slug": "aqua-vivant"
    },
    {
        "title": "Palante Ganado",
        "description": "A comprehensive digital livestock management platform for ranches. It enables real-time inventory tracking, movement records, and detailed reporting to improve ranch operations.",
        "impact": "Focus: A comprehensive digital livestock management platform for ranches. It enables real-time inventory tracking, movement records, and detailed reporting to improve ranch operations.",
        "image": "../assets/palanteganado-card.jpg",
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
        "description": "An innovative platform for creating and managing government services online. It improves access to public services, reduces waiting times, and streamlines administrative processes.",
        "impact": "Focus: A platform for creating and managing government services through a digital portal.",
        "image": "../assets/ventanilla-card.jpg",
        "url": "http://cancun-digital.mx/",
        "tech": [
            "Vue.js",
            "Express",
            "PostgreSQL"
        ],
        "slug": "ventanilla-digital",
        "problem": "Make government services accessible and organize their management online.",
        "solution": "A platform for creating and managing government services through a digital portal."
    },
    {
        "title": "Ventanilla Digital Monterrey",
        "description": "A new version of the municipal digital services platform, featuring automation, application tracking, and AI-powered citizen support tools.",
        "impact": "Focus: A new version of the municipal digital services platform, featuring automation, application tracking, and AI-powered citizen support tools.",
        "image": "../assets/ventanilla-monterrey-card.jpg",
        "url": "https://ventanilladigital.monterrey.gob.mx/",
        "tech": [
            "React",
            "AI",
            "Digital Government",
            "Automation"
        ],
        "slug": "ventanilla-digital-monterrey"
    },
    {
        "title": "Sistema MatIAs",
        "description": "An intelligent WhatsApp bot integrating Gemini for automated responses, natural language processing, and business process automation.",
        "impact": "Focus: An intelligent WhatsApp bot integrating Gemini for automated responses, natural language processing, and business process automation.",
        "image": "../assets/matias-card.jpg",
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
        "description": "A new version of the AI-enabled system for planning, prioritization, and delivering results. It integrates operational tracking, dashboards, and workflows for municipal governments.",
        "impact": "Focus: A new version of the AI-enabled system for planning, prioritization, and delivering results. It integrates operational tracking, dashboards, and workflows for municipal governments.",
        "image": "../assets/garner-ia-card.jpg",
        "url": "https://monterrey.garner-ia.com/",
        "tech": [
            "React",
            "AI",
            "Dashboards",
            "Digital Government"
        ],
        "slug": "garner-system"
    },
    {
        "title": "Agentecitas",
        "description": "A conversational WhatsApp agent that automates customer support, schedules appointments, manages services, and centralizes business follow-up with AI assistance.",
        "impact": "Focus: A conversational agent for customer support, appointment scheduling, and service follow-up.",
        "image": "../assets/agentecitas-card.jpg",
        "url": "https://agentecitas.up.railway.app/",
        "tech": [
            "React",
            "WhatsApp",
            "AI",
            "CRM"
        ],
        "slug": "agentecitas",
        "problem": "Handle inquiries and coordinate appointments within WhatsApp conversations.",
        "solution": "A conversational agent for customer support, appointment scheduling, and service follow-up."
    },
    {
        "title": "Aguacatin",
        "description": "An innovative platform connecting diaper distributors to compare prices and offers in real time, enabling efficient distribution and better business opportunities.",
        "impact": "Focus: An innovative platform connecting diaper distributors to compare prices and offers in real time, enabling efficient distribution and better business opportunities.",
        "image": "../assets/aguacatin-card.jpg",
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
        "description": "An internal management platform centralizing clients, projects, work boards, calendars, and resources to coordinate teams and track daily operations.",
        "impact": "Focus: One workspace for clients, boards, calendars, and resources.",
        "image": "../assets/smarthub-card.jpg",
        "url": "https://scshub.up.railway.app/",
        "tech": [
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        ],
        "slug": "smarthub",
        "problem": "Coordinate clients, projects, and tasks without losing context.",
        "solution": "One workspace for clients, boards, calendars, and resources."
    },
    {
        "title": "Volta Fintech",
        "description": "A web platform for a business-focused fintech company showcasing payments, automation, and AI solutions through a customer-oriented digital experience and sales management tools.",
        "impact": "Focus: connecting financial solutions and digital tools to each business's needs.",
        "image": "../assets/volta-fintech-card.jpg",
        "url": "https://voltafintech.com/",
        "tech": [
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        ],
        "slug": "volta-fintech",
        "problem": "Clearly present financial and technology solutions to businesses with different needs.",
        "solution": "A web platform bringing together payments, software, and automation information and making it easy to request a business proposal."
    },
    {
        "title": "Kronos IA",
        "description": "A SaaS workforce time management platform featuring attendance tracking, shift planning, incident management, documentation, and AI assistance to support decisions.",
        "impact": "Focus: centralizing time management and employment records with role-specific experiences.",
        "image": "../assets/kronos-ia-card.jpg",
        "url": "https://kronos-ia.com/",
        "tech": [
            "React",
            "Node.js",
            "MongoDB",
            "PWA"
        ],
        "slug": "kronos-ia",
        "problem": "Organize attendance, schedules, and work-time records across different teams and worksites.",
        "solution": "A platform that centralizes work-time records, scheduling, tracking, and documentation to simplify daily operations."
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
        menuToggle.setAttribute('aria-label', open ? "Close menu" : "Open menu");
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
        $('.project-count').textContent = `SHOWING ${String(count).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
        updateScroll();
    }));

    // Native dialogs provide focus trapping, Escape and focus restoration.
    const projectDialog = $('#project-dialog');
    const escapeHTML = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    function openProject(index) {
        const project = projects[index];
        if (!project) return;
        $('#project-dialog-body').innerHTML = `<img src="${project.image}" alt="View of ${escapeHTML(project.title)}" width="900" height="500"><div class="dialog-content"><h2 id="project-dialog-title">${escapeHTML(project.title)}</h2><p>${escapeHTML(project.description)}</p>${project.problem ? `<div class="case-summary"><h3>The problem</h3><p>${escapeHTML(project.problem)}</p><h3>The solution</h3><p>${escapeHTML(project.solution)}</p></div>` : ""}<div class="project-tech">${project.tech.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div><a class="text-link project-detail-link" href="proyectos/${project.slug}/">View case and shareable link ↗</a><a class="btn btn-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Explore the site</a></div>`;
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
        { title: "Home", type: "SECTION", target: '#home' },
        { title: "Development process · from idea to working system", type: "SECTION", target: '#process' },
        { title: "Professional projects", type: "SECTION", target: '#projects' },
        { title: "About Alejandro", type: "SECTION", target: '#about' },
        { title: "Services · development and consulting", type: "SECTION", target: '#services' },
        { title: "AI agent lab", type: 'LAB', target: '#lab' },
        { title: "Tech stack · technologies", type: "SECTION", target: '#skills' },
        { title: "Professional experience", type: "SECTION", target: '#experience' },
        { title: "Education · academic background", type: "SECTION", target: '#education', keywords: "Universidad Autónoma de Zacatecas Computer Systems Engineering 2002 2007" },
        { title: "Contact · start a project", type: "SECTION", target: '#contact' },
        ...projects.map((project, index) => ({ title: project.title, type: "PROJECT", index, keywords: project.tech.join(' ') + ' ' + project.description })),
        ...$$('[data-service]').map(item => ({ title: item.dataset.service, type: "SERVICE", target: '#contact', service: item.dataset.service }))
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
            empty.textContent = "No matches. Try “AI,” “React,” or “contact.”";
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
            input: "Hi, do you have an appointment available tomorrow?",
            explanation: "I identify the scheduling intent, check available times, and offer options before confirming the appointment.",
            logs: ["> intent detected: schedule_appointment", "> checking sample calendar…", "> options found · awaiting confirmation"],
            output: "In this example, 10:00 AM and 4:30 PM are available. Which do you prefer? An appointment is booked only after your confirmation."
        },
        government: {
            input: "What do I need to apply for a business operating license?",
            explanation: "I identify the service, consult a requirements database, and organize the next steps for the applicant.",
            logs: ["> intent detected: government_service_inquiry", "> checking sample catalog…", "> guidance prepared · human review available"],
            output: "I would show you the requirements in the municipal catalog and the application link. If your case needs review, I would route it to the appropriate department. Requirements vary by municipality."
        },
        leads: {
            input: "I'm looking for an investment property. My budget is 2 million pesos.",
            explanation: "I identify needs and budget, check inventory, and prepare the context for the sales team to follow up.",
            logs: ["> intent detected: real_estate_investment", "> connecting sample inventory and CRM…", "> lead structured · ready for follow-up"],
            output: "I've noted your budget of 2 million pesos and your investment goal. What area are you interested in? With that information, I can filter options and prepare a follow-up with an advisor."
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
        $('#lab-log').textContent = "> workflow ready to run_";
        $$('.pipeline-node').forEach(node => node.classList.remove('running', 'done'));
        runButton.disabled = false;
        runButton.innerHTML = "Run simulation <span aria-hidden=\"true\">▶</span>";
    }
    $$('.lab-options button').forEach(button => button.addEventListener('click', () => selectMission(button.dataset.mission)));
    runButton.addEventListener('click', async () => {
        const generation = ++demoGeneration;
        const mission = missions[missionKey];
        const nodes = $$('.pipeline-node');
        runButton.disabled = true;
        runButton.textContent = "Running…";
        $('#lab-output').textContent = "Processing the sample workflow…";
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
        runButton.innerHTML = "Run simulation again <span aria-hidden=\"true\">↻</span>";
    });

    // Contact preserves the existing Formspree destination; no submissions on load.
    function prefillService(service) {
        const message = $('#message');
        if (!message.value.trim()) message.value = `I'm interested in ${service.toLowerCase()}. My project is about: `;
    }
    $('#copy-email').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText('alejandrovillarroel@gmail.com'); toast("Email copied. Let's talk!"); }
        catch { toast("My email: alejandrovillarroel@gmail.com"); }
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
            status.textContent = "Please enter your name and describe your project.";
            status.classList.add('error');
            (!name.value.trim() ? name : message).focus();
            return;
        }
        if (button.disabled) return;
        button.disabled = true;
        button.textContent = "Sending your idea…";
        status.textContent = "Sending message…";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: controller.signal });
            if (!response.ok) throw new Error('Submission failed');
            form.reset();
            status.textContent = "Message sent! I'll be in touch soon to discuss your project.";
            status.classList.add('success');
        } catch {
            status.textContent = "Your message couldn't be sent. It's still here; try again or email me at alejandrovillarroel@gmail.com.";
            status.classList.add('error');
        } finally {
            clearTimeout(timeout);
            button.disabled = false;
            button.innerHTML = "Let's talk about your project";
        }
    });
})();
