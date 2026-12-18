import Footer from '@/components/Footer';
import NavBar from '@/components/NavBar';
import { LanguageProvider } from '@/context/LanguageContext';
import '@/styles/globals.css';
import { AnimatePresence } from 'framer-motion';
import { Montserrat } from 'next/font/google';
import Head from 'next/head';
import { useRouter } from 'next/router';

const montserrat = Montserrat({
	subsets: ['latin'],
	variable: '--font-mont',
});

export default function App({ Component, pageProps }) {
	const router = useRouter();
	return (
		<>
			<Head>
				<meta
					name='viewport'
					content='width=device-width, initial-scale=1'
				/>
				<meta property='og:type' content='website' />
				<meta property='og:title' content='Lucas Ribeiro | Full-Stack Developer' />
				<meta
					property='og:description'
					content='Full-Stack Developer specializing in Next.js, React, NestJS, TypeScript, and scalable web applications.'
				/>
				<meta property='og:image' content='/images/profile/indeximg.png' />
				<link rel='icon' href='/favicon.png' />
			</Head>
			<LanguageProvider>
				<main
					className={`${montserrat.variable} font-mont bg-light dark:bg-dark  w-full min-h-screen `}
				>
					<NavBar />
					<AnimatePresence mode='wait'>
						<Component key={router.asPath} {...pageProps} />
					</AnimatePresence>
					<Footer />
				</main>
			</LanguageProvider>
		</>
	);
}
