import { motion, useScroll } from 'framer-motion';
import React, { useRef } from 'react';
import LiIcon from './LiIcon';
import { useLanguage } from '@/context/LanguageContext';

const EXPERIENCES = [
	{
		position: { en: 'Frontend Developer', es: 'Desarrollador Frontend' },
		company: 'Gunei',
		companyLink: null,
		time: { en: 'July 2025 - Present', es: 'Julio 2025 - Actualidad' },
		address: { en: 'Argentina (Remote)', es: 'Argentina (Remoto)' },
		work: {
			en: 'I develop and maintain the frontend architecture of a multi-tenant SaaS ERP platform built with Svelte 5, SvelteKit 2, TypeScript, and Tailwind CSS 4. My work spans complex financial modules—including electronic invoicing, treasury, bank reconciliation, and accounting—while enforcing strict multi-company isolation, RBAC security, and automated quality gates with Vitest, Playwright, Docker, and GitHub Actions.',
			es: 'Desarrollo y mantengo la arquitectura frontend de una plataforma ERP SaaS multiempresa construida con Svelte 5, SvelteKit 2, TypeScript y Tailwind CSS 4. Trabajo sobre módulos financieros complejos —facturación electrónica, tesorería, conciliación bancaria y contabilidad— garantizando aislamiento multiempresa, seguridad por roles (RBAC) y calidad continua con Vitest, Playwright, Docker y GitHub Actions.',
		},
	},
	{
		position: { en: 'FullStack Developer', es: 'Desarrollador Full-Stack' },
		company: 'DevoCamp',
		companyLink: 'https://devocamptuc.com',
		time: { en: 'July 2023 - July 2025', es: 'Julio 2023 - Julio 2025' },
		address: { en: 'Weehawken, New Jersey', es: 'Weehawken, New Jersey' },
		work: {
			en: 'Integral member of the Full-Stack Development team, building robust and scalable applications using NestJS, Docker, Next.js, Tailwind CSS, Jest, and Playwright. Designed and implemented end-to-end solutions ensuring high code quality and performance optimization.',
			es: 'Integrante del equipo de desarrollo Full-Stack, construyendo aplicaciones robustas y escalables con NestJS, Docker, Next.js, Tailwind CSS, Jest y Playwright. Diseño e implementación de soluciones end-to-end con foco en calidad de código y optimización.',
		},
	},
	{
		position: { en: 'Frontend Developer', es: 'Desarrollador Frontend' },
		company: 'Easy Life Marketing',
		companyLink: 'https://www.easylifemk.com',
		time: { en: '2024', es: '2024' },
		address: { en: 'Madrid, Spain', es: 'Madrid, España' },
		work: {
			en: 'Completed a two-month freelance project, developing six customizable templates in Next.js. These templates empower users to create their own unique web pages effortlessly, leveraging a modular and user-friendly design system.',
			es: 'Proyecto freelance de dos meses donde desarrollé seis plantillas personalizables en Next.js con un sistema de diseño modular para que los usuarios creen sus propias páginas web fácilmente.',
		},
	},
	{
		position: { en: 'FullStack Developer', es: 'Desarrollador Full-Stack' },
		company: 'Radio Historias Comunes',
		companyLink: 'https://radiosemilla.com.ar',
		time: { en: '2024', es: '2024' },
		address: { en: 'Mar del Plata, Argentina', es: 'Mar del Plata, Argentina' },
		work: {
			en: 'Built an application to listen to previously broadcast radio programs using Next.js, MongoDB, and Tailwind CSS.',
			es: 'Creación de una aplicación para escuchar programas de radio ya emitidos utilizando Next.js, MongoDB y Tailwind CSS.',
		},
	},
	{
		position: { en: 'FullStack Developer', es: 'Desarrollador Full-Stack' },
		company: 'Championship Vinyl',
		companyLink: 'https://championship-vinyl.vercel.app',
		time: { en: '2022-2023', es: '2022-2023' },
		address: { en: 'Mar del Plata, Argentina', es: 'Mar del Plata, Argentina' },
		work: {
			en: 'Worked on an e-commerce platform building both the frontend and backend with Firebase and React.js.',
			es: 'Desarrollo frontend y backend de una tienda e-commerce utilizando React.js y Firebase.',
		},
	},
	{
		position: { en: 'Administrative & Logistics', es: 'Administración y Logística' },
		company: 'Sistemas Video Comunicación',
		companyLink: 'https://www.svc.com.ar',
		time: { en: '2016-2022', es: '2016-2022' },
		address: { en: 'Buenos Aires, Argentina', es: 'Buenos Aires, Argentina' },
		work: {
			en: 'General administrative tasks, logistics, problem resolution, payment management, and customer support.',
			es: 'Tareas administrativas generales, logística, resolución de problemas, gestión de pagos y atención al cliente.',
		},
	},
];

const Details = ({ position, company, companyLink, time, address, work }) => {
	const ref = useRef(null);
	return (
		<li
			ref={ref}
			className='my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%] '
		>
			<LiIcon reference={ref} />
			<motion.div
				initial={{ y: 50 }}
				whileInView={{ y: 0 }}
				transition={{ duration: 0.5, type: 'spring' }}
			>
				<h3 className=' capitalize font-bold text-2xl  sm:text-xl xs:text-lg'>
					{position}&nbsp;{' '}
					{companyLink ? (
						<a
							href={companyLink}
							target='_blank'
							rel='noopener noreferrer'
							className=' text-primary capitalize  dark:text-primaryDark '
						>
							{company}
						</a>
					) : (
						<span className=' text-primary capitalize  dark:text-primaryDark '>
							{company}
						</span>
					)}
				</h3>
				<span className=' capitalize font-medium text-dark/75  dark:text-light/75 xs:text-sm  '>
					{time} | {address}
				</span>
				<p className='font-medium w-full  md:text-sm'>{work}</p>
			</motion.div>
		</li>
	);
};

const Experience = () => {
	const ref = useRef(null);
	const { t } = useLanguage();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'center start'],
	});

	return (
		<div className='my-64'>
			<h2 className=' font-bold text-8xl mb-32 w-full text-center  md:text-6xl xs:text-4xl md:mb-16 '>
				{t({ en: 'Experience', es: 'Experiencia' })}
			</h2>

			<div ref={ref} className='w-[75%] mx-auto relative lg:w-[90%] md:w-full'>
				<motion.div
					style={{ scaleY: scrollYProgress }}
					className=' absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light  md:w-[2px] md:left-[30px] xs:left-[20px] '
				/>
				<ul className=' w-full flex flex-col items-start justify-between ml-4 '>
					{EXPERIENCES.map((item) => (
						<Details
							key={`${item.company}-${item.time.en}`}
							position={t(item.position)}
							company={item.company}
							companyLink={item.companyLink}
							time={t(item.time)}
							address={t(item.address)}
							work={t(item.work)}
						/>
					))}
				</ul>
			</div>
		</div>
	);
};

export default Experience;
