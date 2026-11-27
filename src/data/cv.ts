export const languages = ['en', 'pt'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export interface Job {
	role: string;
	company: string;
	location: string;
	period: string;
	highlights: string[];
}

export interface Project {
	name: string;
	tag: string;
	url?: string;
	description: string;
}

export interface CV {
	meta: { title: string; description: string };
	ui: {
		nav: {
			profile: string;
			experience: string;
			projects: string;
			skills: string;
			education: string;
			contact: string;
		};
		available: string;
		greeting: string;
		ctaPrimary: string;
		ctaSecondary: string;
		downloadCv: string;
		languagesTitle: string;
		email: string;
		switchLanguage: string;
		footer: string;
	};
	name: string;
	shortName: string;
	headline: string;
	location: string;
	email: string;
	linkedin: string;
	website: string;
	summary: string;
	experience: Job[];
	projects: Project[];
	skills: { group: string; items: string[] }[];
	education: { title: string; school: string; year: string }[];
	spokenLanguages: { name: string; level: string }[];
}

const shared = {
	name: 'Pedro Daniel de Melo Parente',
	shortName: 'Pedro Parente',
	headline: 'Software Engineer · Full-Stack Developer',
	email: 'hi@pedroparente.com',
	linkedin: 'https://linkedin.com/in/pedro-prnt',
	website: 'https://pedroparente.com',
};

export const cv: Record<Lang, CV> = {
	en: {
		...shared,
		meta: {
			title: 'Pedro Parente — Software Engineer',
			description:
				'Full-Stack Developer based in Coimbra, Portugal, with 7+ years building web platforms with Laravel, NestJS, React, Next.js and SvelteKit.',
		},
		ui: {
			nav: {
				profile: 'Profile',
				experience: 'Experience',
				projects: 'Projects',
				skills: 'Skills',
				education: 'Education',
				contact: 'Contact',
			},
			available: 'Open to new opportunities',
			greeting: "Hi, I'm",
			ctaPrimary: 'Get in touch',
			ctaSecondary: 'View experience',
			downloadCv: 'Download CV',
			languagesTitle: 'Languages',
			email: 'Email',
			switchLanguage: 'Ver em português',
			footer: 'Built with Astro.',
		},
		location: 'Coimbra, Portugal',
		summary:
			'Full-Stack Developer with over 7 years of experience as the sole developer at Fundação FEFAL, owning the full application lifecycle end to end with Laravel, NestJS, React, Next.js and SvelteKit. Experienced in modernising legacy systems, building cybersecurity platforms for the public sector and integrating AI into web applications. Looking for a Software Engineer role where I can contribute to impactful products and keep growing technically.',
		experience: [
			{
				role: 'Full-Stack Developer',
				company: 'Fundação FEFAL',
				location: 'Coimbra, Portugal',
				period: 'March 2019 – Present',
				highlights: [
					'Sole developer at the foundation, owning the full development lifecycle: requirements gathering, architecture, development, deployment and maintenance.',
					"Built the foundation's training management system, which has handled over 20,000 enrolments since 2019, and recently modernised it by migrating from CodeIgniter 3 to Laravel 13.",
					'Integrated Zoom into the training platform during the COVID-19 pandemic; online sessions now serve over 300 trainees daily.',
					'Created Atlas (atlas.fefal.pt), a platform that lets Portuguese municipalities identify the vulnerabilities affecting their IT assets.',
					"Engineered the web application for the foundation's internal AI system.",
					'Took part in cybersecurity audits as part of CyberHeki (cyberheki.fefal.pt), creating the phishing templates used in simulations.',
					'Developed the current FEFAL website (fefal.pt).',
					'Delivered the internal document management system.',
					'Prototyped an interactive virtual reality (VR) training proof of concept in Unity (C#) covering multiple topics.',
				],
			},
		],
		projects: [
			{
				name: 'Atlas',
				tag: 'Cybersecurity',
				url: 'https://atlas.fefal.pt',
				description: 'Lets Portuguese municipalities identify the vulnerabilities affecting their IT assets.',
			},
			{
				name: 'Training management system',
				tag: 'Laravel · Zoom API',
				description:
					'20,000+ enrolments since 2019 and 300+ online trainees daily; migrated from CodeIgniter 3 to Laravel 13.',
			},
			{
				name: 'CyberHeki',
				tag: 'Security audits',
				url: 'https://cyberheki.fefal.pt',
				description: 'Cybersecurity audits; created the phishing templates used in simulations.',
			},
			{
				name: 'Internal AI system',
				tag: 'AI integration',
				description: "Web application for the foundation's internal AI system.",
			},
			{
				name: 'FEFAL website',
				tag: 'Website',
				url: 'https://fefal.pt',
				description: "The foundation's current institutional website.",
			},
			{
				name: 'Document management system',
				tag: 'Internal tool',
				description: 'The internal document management system.',
			},
			{
				name: 'VR training',
				tag: 'Unity · C#',
				description: 'Interactive virtual reality training proof of concept covering multiple topics.',
			},
		],
		skills: [
			{ group: 'Languages', items: ['PHP', 'JavaScript', 'TypeScript', 'C#'] },
			{ group: 'Front-end', items: ['React', 'Next.js', 'SvelteKit', 'Tailwind CSS'] },
			{ group: 'Back-end', items: ['Laravel', 'NestJS', 'CodeIgniter', 'REST APIs'] },
			{ group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
			{ group: 'Authentication', items: ['Better Auth', 'Microsoft Entra ID (SSO)'] },
			{ group: 'DevOps & Tools', items: ['Git', 'Docker', 'CI/CD', 'Automated testing'] },
			{
				group: 'Other',
				items: ['AI integration in web applications', 'Zoom API', 'Unity', 'Virtual reality (VR)'],
			},
		],
		education: [
			{
				title: 'Vocational Course in Information Systems Programming',
				school: 'Escola Secundária Avelar Brotero, Coimbra, Portugal',
				year: '2019',
			},
		],
		spokenLanguages: [
			{ name: 'Portuguese', level: 'Native' },
			{ name: 'English', level: 'Advanced' },
		],
	},
	pt: {
		...shared,
		meta: {
			title: 'Pedro Parente — Software Engineer',
			description:
				'Full-Stack Developer em Coimbra, com mais de 7 anos a construir plataformas web com Laravel, NestJS, React, Next.js e SvelteKit.',
		},
		ui: {
			nav: {
				profile: 'Perfil',
				experience: 'Experiência',
				projects: 'Projetos',
				skills: 'Competências',
				education: 'Formação',
				contact: 'Contacto',
			},
			available: 'Disponível para novas oportunidades',
			greeting: 'Olá, sou o',
			ctaPrimary: 'Contactar',
			ctaSecondary: 'Ver experiência',
			downloadCv: 'Descarregar CV',
			languagesTitle: 'Idiomas',
			email: 'Email',
			switchLanguage: 'View in English',
			footer: 'Feito com Astro.',
		},
		location: 'Coimbra, Portugal',
		summary:
			'Full-Stack Developer com mais de 7 anos de experiência como único developer da Fundação FEFAL, responsável por todo o ciclo de vida das aplicações, do back-end ao front-end, com Laravel, NestJS, React, Next.js e SvelteKit. Experiência na modernização de sistemas legados, em plataformas de cibersegurança para a administração pública e na integração de IA em aplicações web. Procuro uma função de Software Engineer onde possa contribuir para produtos de impacto e continuar a crescer tecnicamente.',
		experience: [
			{
				role: 'Full-Stack Developer',
				company: 'Fundação FEFAL',
				location: 'Coimbra',
				period: 'Março 2019 – Presente',
				highlights: [
					'Único developer da fundação, responsável por todo o ciclo de desenvolvimento das aplicações: levantamento de requisitos, arquitetura, desenvolvimento, deployment e manutenção.',
					'Desenvolvi o sistema de gestão de formação da fundação, com mais de 20 000 inscrições desde 2019. Modernizei-o recentemente, migrando-o de CodeIgniter 3 para Laravel 13.',
					'Integrei a plataforma Zoom no sistema de formação durante a pandemia de COVID-19. As sessões online contam hoje com mais de 300 formandos por dia.',
					'Criei o Atlas (atlas.fefal.pt), uma plataforma que permite aos municípios portugueses identificar as vulnerabilidades que afetam os seus ativos tecnológicos.',
					'Construí a aplicação web de interação com o sistema de IA interno da fundação.',
					'Participei em auditorias de cibersegurança no âmbito do CyberHeki (cyberheki.fefal.pt), onde criei os templates de phishing usados nas simulações.',
					'Fui responsável pelo atual website institucional da FEFAL (fefal.pt).',
					'Implementei o sistema de gestão documental interno.',
					'Concebi em Unity (C#) uma prova de conceito de formação interativa em realidade virtual (VR) sobre diversos temas.',
				],
			},
		],
		projects: [
			{
				name: 'Atlas',
				tag: 'Cibersegurança',
				url: 'https://atlas.fefal.pt',
				description:
					'Permite aos municípios portugueses identificar as vulnerabilidades que afetam os seus ativos tecnológicos.',
			},
			{
				name: 'Sistema de gestão de formação',
				tag: 'Laravel · Zoom API',
				description:
					'Mais de 20 000 inscrições desde 2019 e 300+ formandos online por dia; migrado de CodeIgniter 3 para Laravel 13.',
			},
			{
				name: 'CyberHeki',
				tag: 'Auditorias de segurança',
				url: 'https://cyberheki.fefal.pt',
				description: 'Auditorias de cibersegurança; criei os templates de phishing usados nas simulações.',
			},
			{
				name: 'Sistema de IA interno',
				tag: 'Integração de IA',
				description: 'Aplicação web de interação com o sistema de IA interno da fundação.',
			},
			{
				name: 'Website da FEFAL',
				tag: 'Website',
				url: 'https://fefal.pt',
				description: 'O atual website institucional da fundação.',
			},
			{
				name: 'Sistema de gestão documental',
				tag: 'Ferramenta interna',
				description: 'O sistema de gestão documental interno.',
			},
			{
				name: 'Formação em VR',
				tag: 'Unity · C#',
				description: 'Prova de conceito de formação interativa em realidade virtual sobre diversos temas.',
			},
		],
		skills: [
			{ group: 'Linguagens', items: ['PHP', 'JavaScript', 'TypeScript', 'C#'] },
			{ group: 'Front-end', items: ['React', 'Next.js', 'SvelteKit', 'Tailwind CSS'] },
			{ group: 'Back-end', items: ['Laravel', 'NestJS', 'CodeIgniter', 'REST APIs'] },
			{ group: 'Bases de dados', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
			{ group: 'Autenticação', items: ['Better Auth', 'Microsoft Entra ID (SSO)'] },
			{
				group: 'DevOps e ferramentas',
				items: ['Git', 'Docker', 'CI/CD', 'Testes automatizados'],
			},
			{
				group: 'Outros',
				items: ['Integração de IA em aplicações web', 'Zoom API', 'Unity', 'Realidade virtual (VR)'],
			},
		],
		education: [
			{
				title: 'Curso de Programação de Sistemas de Informação',
				school: 'Escola Secundária Avelar Brotero, Coimbra',
				year: '2019',
			},
		],
		spokenLanguages: [
			{ name: 'Português', level: 'Nativo' },
			{ name: 'Inglês', level: 'Avançado' },
		],
	},
};

/** Turns bare fefal.pt domains mentioned in CV text into links. Input is trusted, static text. */
export function linkify(text: string): string {
	const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return escaped.replace(
		/\b((?:[a-z0-9-]+\.)?fefal\.pt)\b/g,
		'<a href="https://$1" target="_blank" rel="noopener">$1</a>',
	);
}
