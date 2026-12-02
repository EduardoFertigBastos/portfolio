import React, { useEffect } from "react";

import './style.css';
import About from "components/About";
import Contact from "components/Contact";
import Footer from "components/Footer";
import Header from "components/Header";
import Home from "components/Home";
import Portfolio from "components/Portfolio";
import Skills from "components/Skills";

import { useLanguage } from "hooks/language";


const HomePage = () => {
	const { getLanguage } = useLanguage();
	const isPortuguese = getLanguage() === 'pt';

	useEffect(() => {
		document.documentElement.lang = isPortuguese ? 'pt-BR' : 'en';
		document.title = isPortuguese
			? 'Eduardo Fertig Bastos | Portfólio'
			: 'Eduardo Fertig Bastos | Portfolio';
	}, [isPortuguese]);
	
	return (
		<>
			<a className="skip-link" href="#main-content">
				{isPortuguese ? 'Pular para o conteúdo principal' : 'Skip to main content'}
			</a>
			<Header />

			<main className="main" id="main-content" tabIndex={-1}>
				<Home></Home>
				<About></About>

				<Portfolio></Portfolio>
			
				<Skills></Skills>
				<Contact></Contact>
			</main>

			<Footer></Footer>
		</>
	);
};

export default HomePage;
