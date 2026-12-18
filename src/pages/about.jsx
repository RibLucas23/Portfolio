import AnimatedText from '@/components/AnimatedText';
import Layout from '@/components/Layout';
import Head from 'next/head';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import profilePic from '../../public/images/profile/cvImg.png';
import { useInView, useMotionValue, useSpring } from 'framer-motion';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import TransitionEffect from '@/components/TransitionEffect';
import { useLanguage } from '@/context/LanguageContext';

const AnimatedNumbers = ({ value }) => {
	const ref = useRef(null);
	const motionValue = useMotionValue(0);
	const springValue = useSpring(motionValue, { duration: 3000 });
	const isInView = useInView(ref, { once: true });

	useEffect(() => {
		if (isInView) {
			motionValue.set(value);
		}
	}, [isInView, value, motionValue]);

	useEffect(() => {
		springValue.on('change', (latest) => {
			if (ref.current && latest.toFixed(0) <= value) {
				ref.current.textContent = latest.toFixed(0);
			}
		});
	}, [springValue, value]);

	return <span ref={ref}></span>;
};

const About = () => {
	const { t } = useLanguage();
	return (
		<>
			<Head>
				<title>{`Lucas Ribeiro | ${t({ en: 'About', es: 'Sobre mí' })}`}</title>
				<meta
					name='description'
					content='Lucas Ribeiro Portfolio | About'
				/>
			</Head>
			<TransitionEffect />
			<main className='flex w-full flex-col items-center justify-center dark:text-light
'>
				<Layout classname='pt-16'>
					<AnimatedText
						text={t({
							en: 'Dedication Drives Our Mission!',
							es: '¡La Dedicación Impulsa Nuestra Misión!',
						})}
						classname='mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8'
					/>
					<div className='grid w-full grid-cols-8 gap-16 sm:gap-8'>
						<div className='col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:!col-span-8 '>
							<h2 className='mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75 
'>
								{t({ en: 'Biography', es: 'Biografía' })}
							</h2>
							<p className='font-medium   '>
								{t({
									en: "Greetings! I'm Lucas, a dedicated full-stack developer specializing in building scalable web applications and user-centric interfaces. I have been immersed in this ever-evolving field since 2021, bringing my passion and expertise to every project.",
									es: '¡Hola! Soy Lucas, desarrollador full-stack especializado en construir aplicaciones web escalables e interfaces centradas en el usuario. Me dedico a este campo en constante evolución desde 2021, aportando pasión y criterio técnico a cada proyecto.',
								})}
							</p>
							<p className='font-medium  my-4  '>
								{t({
									en: "My approach to engineering transcends aesthetics; it's a problem-solving endeavor that prioritizes reliable architecture and seamless user experiences. Whether it's an enterprise SaaS platform, an offline-first PWA, or a full-stack product, I consistently deliver clean and maintainable solutions.",
									es: 'Mi enfoque va más allá de lo visual: priorizo la resolución de problemas con arquitectura sólida y experiencias de usuario fluidas. Ya sea en una plataforma SaaS empresarial, una PWA offline-first o un producto full-stack, busco siempre soluciones limpias y mantenibles.',
								})}
							</p>
							<p className='font-medium   '>
								{t({
									en: "I eagerly await the chance to channel my expertise and enthusiasm into your upcoming project. Let's make your vision a reality!",
									es: 'Estoy listo para aportar mi experiencia y entusiasmo a tu próximo proyecto. ¡Hagamos realidad tu idea!',
								})}
							</p>
						</div>

						<div className='col-span-3 relative h-max rounded-2xl border-2 border-solid border-dark bg-light p-8  dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:!col-span-8' >
							<div className='absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark  dark:bg-light  ' />
							<Image
								src={profilePic}
								alt='profilePic'
								className='w-full h-auto rounded-2xl'
								priority
								sizes='(max-width: 768px) 100vw,
						(max-width: 1200px) 50vw,
						33vw'
							/>
						</div>

						<div className=' col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row xl:items-center  md:order-3 '>
							<div className='flex flex-col items-end justify-center xl:items-center '>
								<span className='inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl'>
									<AnimatedNumbers value={4} />+
								</span>
								<h2 className='text-xl font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base xs:text-sm'>
									{t({ en: 'Satisfied clients', es: 'Clientes satisfechos' })}
								</h2>
							</div>

							<div className='flex flex-col items-end justify-center xl:items-center'>
								<span className='inline-block text-7xl font-bold  md:text-6xl sm:text-5xl xs:text-4xl'>
									<AnimatedNumbers value={9} />+
								</span>
								<h2 className='text-xl font-medium capitalize text-dark/75 dark:text-light/75  xl:text-center md:text-lg sm:text-base xs:text-sm'>
									{t({ en: 'Projects completed', es: 'Proyectos completados' })}{' '}
								</h2>
							</div>

							<div className='flex flex-col items-end justify-center xl:items-center'>
								<span className='inline-block text-7xl font-bold  md:text-6xl sm:text-5xl xs:text-4xl'>
									<AnimatedNumbers value={4} />+
								</span>
								<h2 className='text-xl font-medium capitalize text-dark/75 dark:text-light/75  xl:text-center md:text-lg sm:text-base xs:text-sm'>
									{t({ en: 'Years of experience', es: 'Años de experiencia' })}
								</h2>
							</div>
						</div>
					</div>
					<Skills />
					<Experience />
					<Education />
				</Layout>
			</main>
		</>
	);
};

export default About;
