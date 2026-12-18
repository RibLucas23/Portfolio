import { motion } from 'framer-motion';
import React from 'react';
import { FaDatabase, FaTheaterMasks } from 'react-icons/fa';
import {
	SiBun,
	SiCss,
	SiCypress,
	SiDaisyui,
	SiDocker,
	SiExpress,
	SiFirebase,
	SiGit,
	SiGithub,
	SiGithubactions,
	SiHtml5,
	SiJavascript,
	SiJest,
	SiMongodb,
	SiMui,
	SiNestjs,
	SiNextdotjs,
	SiNodedotjs,
	SiPnpm,
	SiPostgresql,
	SiPrettier,
	SiPwa,
	SiReact,
	SiSupabase,
	SiSvelte,
	SiTailwindcss,
	SiTypescript,
	SiVercel,
	SiVite,
	SiVitest,
} from 'react-icons/si';
import { useLanguage } from '@/context/LanguageContext';

const SKILL_CATEGORIES = [
	{
		title: { en: 'Frontend', es: 'Frontend' },
		subtitle: {
			en: 'UI Architecture, PWAs & Client Apps',
			es: 'Arquitectura UI, PWAs y Apps Cliente',
		},
		skills: [
			{ name: 'Svelte 5', icon: SiSvelte },
			{ name: 'SvelteKit', icon: SiSvelte },
			{ name: 'Next.js', icon: SiNextdotjs },
			{ name: 'React', icon: SiReact },
			{ name: 'TypeScript', icon: SiTypescript },
			{ name: 'JavaScript', icon: SiJavascript },
			{ name: 'Tailwind CSS', icon: SiTailwindcss },
			{ name: 'DaisyUI', icon: SiDaisyui },
			{ name: 'PWA', icon: SiPwa },
			{ name: 'HTML5', icon: SiHtml5 },
			{ name: 'CSS3', icon: SiCss },
			{ name: 'Material UI', icon: SiMui },
			{ name: 'Vite', icon: SiVite },
		],
	},
	{
		title: { en: 'Backend & Databases', es: 'Backend y Bases de Datos' },
		subtitle: {
			en: 'APIs, Auth, Offline & Cloud Persistence',
			es: 'APIs, Autenticación y Persistencia',
		},
		skills: [
			{ name: 'NestJS', icon: SiNestjs },
			{ name: 'Node.js', icon: SiNodedotjs },
			{ name: 'Bun', icon: SiBun },
			{ name: 'Express', icon: SiExpress },
			{ name: 'Supabase', icon: SiSupabase },
			{ name: 'PostgreSQL', icon: SiPostgresql },
			{ name: 'MongoDB', icon: SiMongodb },
			{ name: 'IndexedDB', icon: FaDatabase },
			{ name: 'Firebase', icon: SiFirebase },
		],
	},
	{
		title: { en: 'Testing & DevOps', es: 'Testing y DevOps' },
		subtitle: {
			en: 'Quality Assurance, Containers & CI/CD',
			es: 'Calidad, Contenedores y CI/CD',
		},
		skills: [
			{ name: 'Playwright', icon: FaTheaterMasks },
			{ name: 'Vitest', icon: SiVitest },
			{ name: 'Jest', icon: SiJest },
			{ name: 'Cypress', icon: SiCypress },
			{ name: 'Docker', icon: SiDocker },
			{ name: 'GitHub Actions', icon: SiGithubactions },
		],
	},
	{
		title: { en: 'Tools & Workflow', es: 'Herramientas y Flujo' },
		subtitle: {
			en: 'Version Control, Formatting & Deployment',
			es: 'Control de Versiones, Formato y Deploy',
		},
		skills: [
			{ name: 'Git', icon: SiGit },
			{ name: 'GitHub', icon: SiGithub },
			{ name: 'pnpm', icon: SiPnpm },
			{ name: 'Prettier', icon: SiPrettier },
			{ name: 'Vercel', icon: SiVercel },
		],
	},
];

const containerVariants = {
	hidden: { y: 16 },
	visible: {
		y: 0,
		transition: {
			duration: 0.35,
			staggerChildren: 0.03,
		},
	},
};

const itemVariants = {
	hidden: { y: 8 },
	visible: { y: 0 },
};

const SkillCategoryCard = ({ title, subtitle, skills, t }) => {
	return (
		<div className='relative flex flex-col justify-between rounded-2xl border border-solid border-dark bg-light p-8 dark:border-light dark:bg-dark md:p-6'>
			<div className='absolute top-0 -right-2.5 -z-10 h-[102%] w-[101%] rounded-[1.5rem] bg-dark dark:bg-light' />

			<motion.div
				variants={containerVariants}
				initial='hidden'
				whileInView='visible'
				viewport={{ once: true, amount: 0.2 }}
			>
				<div className='mb-6'>
					<h3 className='text-2xl font-bold text-primary dark:text-primaryDark sm:text-xl'>
						{t(title)}
					</h3>
					<p className='mt-1 text-sm font-medium text-dark/70 dark:text-light/70'>
						{t(subtitle)}
					</p>
				</div>

				<ul className='flex flex-wrap gap-3'>
					{skills.map(({ name, icon: Icon }) => (
						<motion.li
							key={name}
							variants={itemVariants}
							whileHover={{ y: -2 }}
							className='flex items-center gap-2 rounded-xl border border-dark/20 bg-dark/5 px-3.5 py-2 text-sm font-semibold text-dark transition-colors hover:border-dark dark:border-light/20 dark:bg-light/10 dark:text-light dark:hover:border-light'
						>
							<Icon className='h-4 w-4 shrink-0 text-primary dark:text-primaryDark' />
							<span>{name}</span>
						</motion.li>
					))}
				</ul>
			</motion.div>
		</div>
	);
};

const Skills = () => {
	const { t } = useLanguage();

	return (
		<section className='mt-48 w-full md:mt-32'>
			<h2 className='mb-16 w-full text-center text-8xl font-bold md:mb-12 md:text-6xl xs:text-4xl'>
				{t({ en: 'Skills', es: 'Habilidades' })}
			</h2>

			<div className='grid grid-cols-2 gap-10 md:grid-cols-1 md:gap-8'>
				{SKILL_CATEGORIES.map((category) => (
					<SkillCategoryCard key={category.title.en} {...category} t={t} />
				))}
			</div>
		</section>
	);
};

export default Skills;
