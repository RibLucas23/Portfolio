import { motion, useScroll } from 'framer-motion';
import React, { useRef } from 'react';
import LiIcon from './LiIcon';
import { useLanguage } from '@/context/LanguageContext';

const EDUCATIONS = [
	{
		type: { en: 'Full-Stack Development (Module I)', es: 'Desarrollo Full-Stack (Módulo I)' },
		time: '2025',
		place: 'Universidad Tecnológica Nacional (UTN)',
		info: {
			en: 'Completed Module I of the Full-Stack Diploma with a final grade of 10/10.',
			es: 'Módulo I de la Diplomatura Full-Stack aprobado con calificación 10/10.',
		},
	},
	{
		type: { en: 'Frontend Developer', es: 'Desarrollador Frontend' },
		time: '2021-2023',
		place: 'CoderHouse',
		info: {
			en: 'Relevant courses included React.js, CSS, HTML, JavaScript, and Firebase.',
			es: 'Cursos principales: React.js, CSS, HTML, JavaScript y Firebase.',
		},
	},
	{
		type: { en: 'Backend Developer', es: 'Desarrollador Backend' },
		time: '2023-2024',
		place: 'CoderHouse',
		info: {
			en: 'Relevant courses included Express, Node.js, MongoDB, Session, Passport, NestJS Server Architecture, and Data Structures.',
			es: 'Cursos principales: Express, Node.js, MongoDB, Session, Passport, Arquitectura de Servidores con NestJS y Estructuras de Datos.',
		},
	},
	{
		type: { en: 'Oracle G3', es: 'Oracle G3' },
		time: '2021-2022',
		place: 'Oracle',
		info: {
			en: 'Coursework in soft skills and programming fundamentals.',
			es: 'Formación en habilidades blandas y fundamentos de programación.',
		},
	},
];

const Details = ({ type, time, place, info }) => {
	const ref = useRef(null);
	return (
		<li
			ref={ref}
			className='my-8 first:mt-0 last:mb-5 w-[60%] mx-auto flex flex-col  justify-between  md:w-[80%] '
		>
			<LiIcon reference={ref} />
			<motion.div
				initial={{ y: 50 }}
				whileInView={{ y: 0 }}
				transition={{ duration: 0.5, type: 'spring' }}
			>
				<h3 className=' capitalize font-bold text-2xl   sm:text-xl xs:text-lg'>{type} </h3>
				<span className=' capitalize font-medium text-dark/75  dark:text-light/75 xs:text-sm '>
					{time} | {place}
				</span>
				<p className='font-medium w-full md:text-sm '>{info}</p>
			</motion.div>
		</li>
	);
};

const Education = () => {
	const ref = useRef(null);
	const { t } = useLanguage();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end 85%'],
	});
	return (
		<div className='my-64'>
			<h2 className=' font-bold text-8xl mb-32 w-full text-center  md:text-6xl xs:text-4xl md:mb-16  '>
				{t({ en: 'Education', es: 'Educación' })}
			</h2>

			<div ref={ref} className='w-[75%] mx-auto relative lg:w-[90%] md:w-full'>
				<motion.div
					style={{ scaleY: scrollYProgress }}
					className=' absolute left-9 top-0 w-[4px] h-full bg-dark origin-top  dark:bg-light    md:w-[2px] md:left-[30px] xs:left-[20px]'
				/>
				<ul className=' w-full flex flex-col items-start justify-between ml-4 '>
					{EDUCATIONS.map((item) => (
						<Details
							key={item.type.en}
							type={t(item.type)}
							time={item.time}
							place={item.place}
							info={t(item.info)}
						/>
					))}
				</ul>
			</div>
		</div>
	);
};

export default Education;
