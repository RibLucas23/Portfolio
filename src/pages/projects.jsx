import React, { useState } from 'react';
import Head from 'next/head';
import AnimatedText from '@/components/AnimatedText';
import Layout from '@/components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { GithubIcon } from '@/components/Icons';
import { motion } from 'framer-motion';
import TransitionEffect from '@/components/TransitionEffect';
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/projects';
import { useLanguage } from '@/context/LanguageContext';

const FramerImage = motion(Image);

const TechBadges = ({ techStack = [] }) => {
	if (!techStack.length) return null;
	return (
		<ul className='mt-3 flex flex-wrap gap-2'>
			{techStack.map((tech) => (
				<li
					key={tech}
					className='rounded-full border border-dark/20 bg-dark/5 px-3 py-1 text-xs font-semibold text-dark dark:border-light/25 dark:bg-light/10 dark:text-light'
				>
					{tech}
				</li>
			))}
		</ul>
	);
};

const FeaturedProject = ({
	type,
	title,
	summary,
	techStack,
	img,
	link,
	github,
	priority = false,
	t,
}) => {
	const primaryHref = link || github;

	return (
		<article
			className='w-full flex items-center justify-between rounded-3xl border border-solid border-dark bg-light shadow-2xl p-12 relative rounded-br-2xl
		dark:border-light dark:bg-dark lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4 xs:w-[90vw]'
		>
			<div
				className='absolute top-0 -right-3 -z-10 w-[100.80%] h-[103%] rounded-[2.5rem] bg-dark rounded-br-3xl
			dark:bg-light xs:-right-2 sm:h-[102%] xs:w-full xs:rounded-[1.5rem]'
			/>

			<Link
				href={primaryHref}
				target='_blank'
				className='w-1/2 cursor-pointer overflow-hidden rounded-lg lg:w-full'
			>
				<FramerImage
					src={img}
					alt={title}
					className='w-full h-auto'
					whileHover={{ scale: 1.05 }}
					transition={{ duration: 0.2 }}
					priority={priority}
					sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw'
				/>
			</Link>

			<div className='w-1/2 flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6'>
				<span className='text-primary font-medium text-xl dark:text-primaryDark xs:text-base'>
					{t(type)}
				</span>
				<Link
					href={primaryHref}
					target='_blank'
					className='hover:underline underline-offset-2'
				>
					<h2 className='my-2 w-full text-left text-4xl font-bold dark:text-light sm:text-sm'>
						{title}
					</h2>
				</Link>
				<p className='my-2 font-medium text-dark dark:text-light sm:text-sm'>
					{t(summary)}
				</p>
				<TechBadges techStack={techStack} />
				<div className='mt-4 flex items-center gap-4'>
					{github && (
						<Link
							href={github}
							target='_blank'
							aria-label={`${title} GitHub repository`}
							className='w-10'
						>
							<GithubIcon className='dark:text-light' />
						</Link>
					)}
					{link ? (
						<Link
							href={link}
							target='_blank'
							className='rounded-lg bg-dark text-light p-2 px-6 text-lg font-semibold dark:bg-light dark:text-dark sm:px-4 sm:text-base'
						>
							{t({ en: 'Visit Project', es: 'Ver Proyecto' })}
						</Link>
					) : (
						github && (
							<Link
								href={github}
								target='_blank'
								className='rounded-lg bg-dark text-light p-2 px-6 text-lg font-semibold dark:bg-light dark:text-dark sm:px-4 sm:text-base'
							>
								{t({ en: 'View Code', es: 'Ver Código' })}
							</Link>
						)
					)}
				</div>
			</div>
		</article>
	);
};

const Project = ({
	title,
	type,
	summary,
	techStack,
	img,
	link,
	github,
	priority = false,
	t,
}) => {
	const primaryHref = link || github;

	return (
		<article className='w-full h-full flex flex-col items-center justify-between rounded-2xl border border-solid border-dark bg-light p-6 relative dark:border-light dark:bg-dark xs:p-4 xs:w-[90vw]'>
			<div className='absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl dark:bg-light md:-right-2 md:w-[101%] xs:h-[102%] xs:rounded-[1.5rem]' />

			<Link
				href={primaryHref}
				target='_blank'
				className='w-full cursor-pointer overflow-hidden rounded-lg'
			>
				<FramerImage
					src={img}
					alt={title}
					className='w-full h-auto'
					whileHover={{ scale: 1.05 }}
					transition={{ duration: 0.2 }}
					priority={priority}
					sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw'
				/>
			</Link>

			<div className='w-full flex flex-1 flex-col items-start justify-between mt-4'>
				<div>
					<span className='text-primary font-medium text-xl dark:text-primaryDark lg:text-lg md:text-base'>
						{t(type)}
					</span>
					<Link
						href={primaryHref}
						target='_blank'
						className='hover:underline underline-offset-2'
					>
						<h2 className='my-2 w-full text-left text-3xl font-bold dark:text-light sm:text-sm'>
							{title}
						</h2>
					</Link>
					{summary && (
						<p className='text-sm font-medium text-dark/80 dark:text-light/80'>
							{t(summary)}
						</p>
					)}
					<TechBadges techStack={techStack} />
				</div>

				<div className='w-full mt-4 flex items-center justify-between'>
					{link ? (
						<Link
							href={link}
							target='_blank'
							className='text-lg font-semibold underline dark:text-light md:text-base'
						>
							{t({ en: 'Visit', es: 'Visitar' })}
						</Link>
					) : (
						github && (
							<Link
								href={github}
								target='_blank'
								className='text-lg font-semibold underline dark:text-light md:text-base'
							>
								{t({ en: 'View Code', es: 'Ver Código' })}
							</Link>
						)
					)}
					{github && (
						<Link
							href={github}
							target='_blank'
							aria-label={`${title} GitHub repository`}
							className='w-8 dark:text-light md:w-6'
						>
							<GithubIcon />
						</Link>
					)}
				</div>
			</div>
		</article>
	);
};

const Projects = () => {
	const [activeCategory, setActiveCategory] = useState('all');
	const { t } = useLanguage();

	const filteredProjects =
		activeCategory === 'all'
			? PROJECTS
			: PROJECTS.filter((project) => project.category === activeCategory);

	return (
		<>
			<Head>
				<title>{`Lucas Ribeiro | ${t({ en: 'Projects', es: 'Proyectos' })}`}</title>
				<meta
					name='description'
					content='Lucas Ribeiro Portfolio | Projects Page'
				/>
			</Head>
			<TransitionEffect />

			<main className='w-full mb-16 flex flex-col items-center justify-center'>
				<Layout classname='pt-16 xs:!p-4'>
					<AnimatedText
						text={t({
							en: 'Imagination and Knowledge!',
							es: '¡Imaginación y Conocimiento!',
						})}
						classname='mb-10 lg:text-7xl sm:mb-6 sm:!text-6xl xs:!text-4xl'
					/>

					<div
						className='mb-14 flex flex-wrap items-center justify-center gap-3'
						role='tablist'
						aria-label='Filter projects by category'
					>
						{PROJECT_CATEGORIES.map((category) => {
							const isActive = activeCategory === category.id;
							return (
								<button
									key={category.id}
									type='button'
									role='tab'
									aria-selected={isActive}
									onClick={() => setActiveCategory(category.id)}
									className={`rounded-full border-2 border-solid px-5 py-2 text-sm font-semibold transition-colors ${
										isActive
											? 'border-dark bg-dark text-light dark:border-light dark:bg-light dark:text-dark'
											: 'border-dark/30 bg-transparent text-dark hover:border-dark dark:border-light/30 dark:text-light dark:hover:border-light'
									}`}
								>
									{t(category.label)}
								</button>
							);
						})}
					</div>

					<div className='grid grid-cols-12 gap-24 gap-y-32 xl:gap-x-16 lg:!gap-x-8 md:!gap-y-24 sm:!gap-x-0'>
						{filteredProjects.map((project, index) => (
							<div
								key={project.id}
								className={
									project.featured ? 'col-span-12' : 'col-span-6 sm:col-span-12'
								}
							>
								{project.featured ? (
									<FeaturedProject {...project} priority={index === 0} t={t} />
								) : (
									<Project {...project} priority={index === 0} t={t} />
								)}
							</div>
						))}
					</div>
				</Layout>
			</main>
		</>
	);
};

export default Projects;
