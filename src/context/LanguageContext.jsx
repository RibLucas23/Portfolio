import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext({
	lang: 'en',
	setLang: () => {},
	toggleLang: () => {},
	t: (obj) => obj?.en ?? '',
});

export const LanguageProvider = ({ children }) => {
	const [lang, setLang] = useState('en');

	useEffect(() => {
		const saved = window.localStorage.getItem('portfolio-lang');
		if (saved === 'en' || saved === 'es') {
			setLang(saved);
		}
	}, []);

	const updateLang = (nextLang) => {
		setLang(nextLang);
		window.localStorage.setItem('portfolio-lang', nextLang);
	};

	const toggleLang = () => {
		updateLang(lang === 'en' ? 'es' : 'en');
	};

	const t = (value) => {
		if (value == null) return '';
		if (typeof value === 'string') return value;
		return value[lang] ?? value.en ?? '';
	};

	return (
		<LanguageContext.Provider
			value={{ lang, setLang: updateLang, toggleLang, t }}
		>
			{children}
		</LanguageContext.Provider>
	);
};

export const useLanguage = () => useContext(LanguageContext);
