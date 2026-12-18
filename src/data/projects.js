import aguasMartinImg from '../../public/images/projects/aguas-martin.jpg';
import championShipVinylImg from '../../public/images/projects/championShip_vinyl.png';
import coderProyectBack from '../../public/images/projects/CoderProyectBack.png';
import coderProyectFront from '../../public/images/projects/CoderProyectFront.png';
import cuentasClarasImg from '../../public/images/projects/cuentas-claras.jpg';
import HCProyect from '../../public/images/projects/HC.png';
import monitoProyect from '../../public/images/projects/monito_petshop.png';
import pizzaProyect from '../../public/images/projects/NicastroPizza.png';
import paseoRapidoImg from '../../public/images/projects/paseo-rapido.jpg';

export const PROJECT_CATEGORIES = [
	{ id: 'all', label: { en: 'All', es: 'Todos' } },
	{ id: 'fullstack', label: { en: 'Full-Stack', es: 'Full-Stack' } },
	{ id: 'frontend', label: { en: 'Frontend', es: 'Frontend' } },
	{ id: 'backend', label: { en: 'Backend', es: 'Backend' } },
];

export const PROJECTS = [
	{
		id: 'cuentas-claras',
		title: 'Cuentas Claras',
		type: {
			en: 'Full-Stack App (Mobile-First PWA)',
			es: 'Aplicación Full-Stack (PWA Mobile-First)',
		},
		category: 'fullstack',
		featured: true,
		summary: {
			en: 'Web app in real-world use by friends and family so lent money, shared items, and monthly fixed expenses never get forgotten. Simplifies splitting group outings or trips with exact cent calculations, minimum-transfer settlements, and shareable guest links with zero signup.',
			es: 'App en uso real entre amigos y familia para no olvidar plata ni objetos prestados, controlar gastos fijos y dividir salidas o viajes sin complicaciones. Calcula saldos exactos, minimiza transferencias y permite sumarse con un link sin registrarse.',
		},
		techStack: [
			'SvelteKit 3',
			'Svelte 5',
			'TypeScript',
			'Supabase',
			'PostgreSQL',
			'Tailwind CSS',
			'Vitest',
		],
		img: cuentasClarasImg,
		link: 'https://cuentas-claras-seven-mu.vercel.app/',
		github: null,
	},
	{
		id: 'aguas-martin',
		title: 'Aguas Martin',
		type: {
			en: 'Offline-First PWA / Frontend Web App',
			es: 'PWA Offline-First / Aplicación Frontend',
		},
		category: 'frontend',
		featured: true,
		summary: {
			en: 'Custom offline-first PWA built for a local water and soda delivery driver to replace manual paper tracking. Lets the driver log deliveries, payments, and returnable jugs per household in one or two taps with zero internet connection required.',
			es: 'PWA offline-first hecha a medida para un repartidor de agua y soda que llevaba todo el control a mano. Permite registrar entregas, pagos y bidones retornables por domicilio en uno o dos toques sin depender de internet en la calle.',
		},
		techStack: [
			'Svelte 5',
			'TypeScript',
			'Dexie (IndexedDB)',
			'Tailwind CSS',
			'daisyUI',
			'Workbox PWA',
			'Vitest',
		],
		img: aguasMartinImg,
		link: 'https://app-aguas-eta.vercel.app/',
		github: null,
	},
	{
		id: 'paseo-rapido',
		title: 'PaseoRapido',
		type: {
			en: 'Frontend App (PWA)',
			es: 'Aplicación Frontend (PWA)',
		},
		category: 'frontend',
		featured: true,
		summary: {
			en: 'Offline-first PWA used daily by dog walkers to replace manual phone notes on the street. Tracks exact pickup and dropoff times, pending payments, and monthly plans in one or two taps, optimized for one-handed mobile use without signal.',
			es: 'PWA offline-first usada a diario por paseadores de perros para dejar atrás el bloc de notas del celular. Permite controlar horarios de retiro y devolución, deudas y abonos mensuales en uno o dos toques con una sola mano y sin internet.',
		},
		techStack: [
			'Svelte 5',
			'Vite',
			'Tailwind CSS',
			'DaisyUI',
			'Service Worker',
		],
		img: paseoRapidoImg,
		link: 'https://paseo-perros.vercel.app/',
		github: null,
	},
	{
		id: 'nicastro-pizza',
		title: 'Nicastro Pizza',
		type: {
			en: 'Full-Stack E-Commerce',
			es: 'E-Commerce Full-Stack',
		},
		category: 'fullstack',
		featured: true,
		summary: {
			en: 'Built with the MERN stack, this pizza e-commerce app simplifies online ordering. Users can effortlessly browse and customize their orders, enjoying seamless delivery to their doorstep.',
			es: 'Aplicación de e-commerce para pizzería construida con el stack MERN. Permite explorar el menú, personalizar pedidos de forma simple y gestionar envíos a domicilio.',
		},
		techStack: ['MongoDB', 'Express', 'React', 'Node.js'],
		img: pizzaProyect,
		link: 'https://pizza-project-tawny.vercel.app',
		github: 'https://github.com/RibLucas23/PizzaProject',
	},
	{
		id: 'historias-comunes',
		title: 'Historias Comunes',
		type: {
			en: 'Full-Stack Web App',
			es: 'Aplicación Web Full-Stack',
		},
		category: 'fullstack',
		featured: false,
		summary: {
			en: 'Web application to listen to previously broadcast radio programs, built with Next.js, MongoDB, and Tailwind CSS.',
			es: 'Aplicación web para escuchar programas de radio ya emitidos, desarrollada con Next.js, MongoDB y Tailwind CSS.',
		},
		techStack: ['Next.js', 'MongoDB', 'Tailwind CSS'],
		img: HCProyect,
		link: 'https://historias-comunes.vercel.app',
		github: 'https://github.com/RibLucas23/historiasComunes',
	},
	{
		id: 'coder-project-frontend',
		title: 'Coder Project Frontend',
		type: {
			en: 'Frontend App',
			es: 'Aplicación Frontend',
		},
		category: 'frontend',
		featured: false,
		summary: {
			en: 'Frontend interface for an e-commerce platform consuming a custom Node.js and Express REST API.',
			es: 'Interfaz frontend para una plataforma de e-commerce conectada a una API REST propia en Node.js y Express.',
		},
		techStack: ['React', 'JavaScript', 'CSS'],
		img: coderProyectFront,
		link: null,
		github: 'https://github.com/RibLucas23/backendFinal-Front',
	},
	{
		id: 'monito-petshop',
		title: 'Monito PetShop',
		type: {
			en: 'Full-Stack Integrative App',
			es: 'Proyecto Integrador Full-Stack',
		},
		category: 'fullstack',
		featured: true,
		summary: {
			en: 'Full-Stack Integrative Project using NestJS for the backend and React with Vite for the frontend. Includes comprehensive testing with Cypress for end-to-end tests and Jest for unit/integration tests, modular architecture, RESTful API, JWT authentication, and responsive design.',
			es: 'Proyecto integrador Full-Stack con NestJS en el backend y React con Vite en el frontend. Incluye pruebas E2E con Cypress, tests unitarios/integración con Jest, arquitectura modular, API REST, autenticación JWT y diseño responsive.',
		},
		techStack: ['NestJS', 'React', 'Vite', 'Jest', 'Cypress'],
		img: monitoProyect,
		link: null,
		github: 'https://github.com/RibLucas23/FullStack-Nest-React',
	},
	{
		id: 'championship-vinyl',
		title: 'Championship Vinyl',
		type: {
			en: 'E-Commerce App',
			es: 'Tienda E-Commerce',
		},
		category: 'fullstack',
		featured: true,
		summary: {
			en: 'A feature-rich Vinyl E-commerce App using React, CSS, Context API, React Router, and Firebase. Inspired by the movie High Fidelity for cinema and music lovers.',
			es: 'E-commerce de vinilos desarrollado con React, CSS, Context API, React Router y Firebase. Inspirado en la película High Fidelity para amantes del cine y la música.',
		},
		techStack: ['React', 'Context API', 'Firebase', 'CSS'],
		img: championShipVinylImg,
		link: 'https://championship-vinyl.vercel.app',
		github: 'https://github.com/RibLucas23/Championship-Vinyl',
	},
	{
		id: 'coder-project-backend',
		title: 'Coder Project Backend',
		type: {
			en: 'Backend API',
			es: 'API Backend',
		},
		category: 'backend',
		featured: false,
		summary: {
			en: 'RESTful backend server with authentication, session management, and MongoDB persistence.',
			es: 'Servidor backend RESTful con autenticación, manejo de sesiones y persistencia en MongoDB.',
		},
		techStack: ['Node.js', 'Express', 'MongoDB', 'Passport'],
		img: coderProyectBack,
		link: null,
		github: 'https://github.com/RibLucas23/backendFinal',
	},
];
