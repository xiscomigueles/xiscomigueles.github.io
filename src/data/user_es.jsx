import React from "react";

const INFO = {
	nav_bar: {
		home: "Inicio",
		about: "Sobre mi",
		projects: "Logros",
		contact: "Contacto",
		MoreProjects: "Ver todos los proyectos -->",
		based_on:
			"Basado en © 2023 Tharindu.dev. Todos los derechos reservados.",
	},

	card_headers: {
		works: "Trabajos",
		studies: "Estudios",
		other_studies: "Información adicional",
		articles: "Experiencia Laboral",
	},

	socials_content: {
		github: "Proyectos GitHub",
		linkedin: "Perfil Profesional en LinkedIn",
	},

	main: {
		title: "Francisco Javier Migueles - Portfolio",
		name: "Francisco Javier Migueles Dominguez",
		email: "miguelesdominguez@gmail.com",
		logo: "/assets/logos/FotitoGibli.png",
	},

	socials: {
		github: "https://github.com/xiscomigueles",
		linkedin:
			"https://www.linkedin.com/in/francisco-javier-migueles-dominguez-911526258/",
		github_uni: "https://github.com/Framigdom",
	},

	homepage: {
		title: "Ingeniero de Software | Java & Full-Stack Developer",
		description:
			"Desarrollador de software especializado en Java, con sólidos conocimientos en Angular y Python, y experiencia en TypeScript, JavaScript, Node.js, SQL, JSF y Docker. Cuento con conocimientos en arquitectura de software, patrones de diseño, DDD y microservicios, además de experiencia en metodologías ágiles e integración de IA agéntica mediante skills y automatizaciones.\n\nMe caracterizo por mi capacidad para resolver problemas, proponer soluciones innovadoras y trabajar en equipo, siempre apostando por las buenas prácticas, la calidad del código y el aprendizaje continuo.",
	},

	about: {
		title: "Francisco Javier Migueles - Friki del código con alma de gamer.",
		description:
			"A lo largo de mi trayectoria he participado en proyectos personales, colaboraciones de código abierto en GitHub y desarrollos profesionales, adquiriendo experiencia y una visión global de la ingeniería de software.\n\nMe gusta afrontar nuevos retos técnicos, resolver problemas y explorar nuevas formas de desarrollar software. Tengo especial interés en la arquitectura de software, los microservicios y la aplicación de inteligencia artificial mediante herramientas agénticas y automatizaciones.\n\nFuera del ámbito profesional, me apasiona el desarrollo de videojuegos. Disfruto participando en game jams y creando pequeños proyectos, con el objetivo de publicar mis propios juegos en Steam algún día.",
	},

	studies: [
		{
			title: "Ingeniería del Software - Ingeniería Informática",
			institution: "Universidad de Sevilla",
			timeframe: "Septiembre 2019 - Julio 2023",
			logo: "/assets/logos/logo_us.png",
		},
	],
	other_studies: [
		{
			title: "B1 Inglés",
			institution: "Cambridge",
			timeframe: "Julio 2018",
			logo: "/assets/logos/cambridge.png",
		},
		{
			title: "Carne de conducir B",
			institution: "DGT",
			timeframe: "Marzo 2023",
			logo: "/assets/logos/dgt.png",
		},
	],

	// work: [
	// 	{
	// 		title: "ddsvsvsvs",
	// 		description:
	// 			"svsdvsddfvsd",
	// 		timeframe: "svsdfvsdfvfsd",
	// 		url: "vfvfsdvsvsdfv",
	// 		logo: "",
	// 	},
	// ],

	contact_header: {
		header: "¿Trabajamos juntos?",
		line_one:
			"Gracias por visitar mi portfolio. Si tienes alguna pregunta, sugerencia o simplemente quieres charlar sobre tecnología, videojuegos o cualquier otro tema, no dudes en contactarme por email.",
		line_two:
			"Te dejo por aqui mi CV en PDF y mi perfil de Linkedin. ¡Espero saber de ti pronto!",
	},

	projects_header: {
		header: "Mis Proyectos Destacados",
		description:
			"A lo largo de mi trayectoria como desarrollador, he llevado a cabo diversos proyectos personales y colaborativos, combinando originalidad, creatividad y un enfoque práctico en la resolución de problemas reales. Desde aplicaciones web hasta pequeños videojuegos, cada proyecto ha sido una oportunidad para aprender, experimentar y crecer profesionalmente, contribuyendo de forma decisiva a mi evolución como desarrollador.",
	},

	projects: [
		{
			title: "FoodCheck",
			description:
				"FoodCheck es una PWA que permite a los usuarios filtrar y comparar productos alimenticios según sus preferencias, dietas e intolerancias. Proyecto colaborativo desarrollado en Python con Django.",
			logo: "/assets/logos/foodcheck.png",
			linkText: "Ver en GitHub",
			link: "https://github.com/ispp-FoodCheck/FoodCheck",
		},
		{
			title: "Phonetic",
			description:
				"Desarrollo de plataforma web para venta de accesorios móviles de diversas marcas, desde fundas hasta cascos VR. Proyecto colaborativo desarrollado en Python con Django.",
			logo: "https://cdn.worldvectorlogo.com/logos/django.svg",
			linkText: "Repositorio privado",
			link: "#",
		},

		{
			title: "Project REMORY",
			description:
				"Proyecto grupal de elicitación de requisitos de una asesoria, donde se realizó tanto un Analisis del Sistema como la obtencion de los Requisitos del Sistema mediantes modelado UML, entrevistas, entre otros.",
			logo: "/assets/logos/logo_us.png",
			linkText: "Ver en GitHub",
			link: "https://github.com/TheNeoStormZ/super-REMORY",
		},

		{
			title: "Decide",
			description:
				"Este proyecto colaborativo, desarrollado en Python con Django, involucró a varios grupos en diversas tareas para un proyecto externo. La idea era crear una plataforma de voto electronico segura, que cumpla una serie de garantías básicas, como la anonimicidad y el secreto del voto.",
			logo: "https://cdn.worldvectorlogo.com/logos/docker-4.svg",
			linkText: "Ver en GitHub",
			link: "https://github.com/Villanueva-del-Trabuco-EGC/decide",
		},

		{
			title: "Dwarf",
			description:
				"Implementación del juego de mesa Dwarf a una plataforma web desarrollada con Spring Framework usando la plantilla de PetClinic. Proyecto colaborativo usando Java y JSP.",
			logo: "https://cdn.worldvectorlogo.com/logos/spring-3.svg",
			linkText: "Ver en GitHub",
			link: "https://github.com/gii-is-DP1/dp1-2021-2022-l8-5",
		},
		{
			title: "Feria CBD",
			description:
				"Proyecto para la asignatura de Complemento de Base de Datos del grado de Ingeniería del Software, donde se realizó una aplicacion web para buscar y localizar casetas de la feria de Sevilla. Proyecto colaborativo desarrollado en Python con Django y usando MongoDB.",
			logo: "/assets/logos/MongoDB.png",
			linkText: "Ver en GitHub",
			link: "https://github.com/DiegoRuizGil/Feria_CBD",
		},
		{
			title: "Gus Gus",
			description:
				"Desarrollo de un videojuego 2D como proyecto final de grado, implementado en Unity con C# y ejecutable en escritorio. El juego se basa en laberintos generados aleatoriamente, donde el jugador debe superar niveles enfrentando enemigos y en el menor tiempo posible.",
			logo: "/assets/logos/gusgus.png",
			linkText: "Ver en GitHub",
			link: "https://github.com/TFG-Framigdom/GusGus",
		},
		{
			title: "Let me in Piss",
			description:
				"Videojuego 2D desarrollado durante la Málaga Jam 2024, con la temática Hazme reír. El juego consiste en alcanzar un destino superando una serie de mini-juegos cómicos a lo largo del recorrido. Proyecto colaborativo creado en Unity con C#.",
			logo: "/assets/logos/itchio.png",
			linkText: "Ver en Itchio",
			link: "https://diegorg64.itch.io/let-me-in-piss",
		},
		{
			title: "Static",
			description:
				"Videojuego 2D desarrollado durante la October Jam 2025, con una temática de terror basada en el concepto “TV estática”. Se trata de un walking simulator en el que el jugador explora una misteriosa casa para descubrir qué ocurrió realmente. Proyecto colaborativo creado en Godot, utilizando GDScript",
			logo: "/assets/logos/itchio.png",
			linkText: "Ver en Itchio",
			link: "https://xiscomigueles.itch.io/staticjam",
		}
	],
	courses_header: {
		title: "Cursos realizados",
	},
	courses: [
		{ name: "Patrones de diseño SOLID", diploma: "/assets/documents/diplomas/SOLID.png" },
		{ name: "Contenedores Docker", diploma: "/assets/documents/diplomas/Docker.png" },
		{ name: "Jakarta EE", diploma: "/assets/documents/diplomas/JakartaEE.png" },
		{ name: "Helm", diploma: "/assets/documents/diplomas/Helm.png" },
		{ name: "Istio", diploma: "/assets/documents/diplomas/Istio.png" },
		{ name: "Kubernetes", diploma: "/assets/documents/diplomas/Kubernetes.png" },
		{ name: "Python PCAP: Certified Associate in Python Programming", diploma: "/assets/documents/diplomas/PCAP.png" },
	],

	
	articles: {
		title: "Experiencia profesional",
		readButton: "Mas infromación",
		list: [
			{
				logo: "/assets/logos/deloitte.jpg",
				companyLink: "https://www.deloitte.com/",
				date: "15/03/2026 - Actualidad",
				title: "Desarrollador Full-Stack - Deloitte",
				description:
					"Incorporación a Deloitte en marzo de 2026, con formación especializada en Inteligencia Artificial, Python y Angular y participación desde julio en Getnet Platforms - Components Trade - Santander.",
				keywords: [
					"Deloitte",
					"Getnet Platforms",
					"Full-Stack",
					"Angular",
					"Microfrontends",
					"Python",
					"Pytalos",
					"Automatización de pruebas",
					"Inteligencia Artificial",
					"Agentes de IA",
					"Skills",
					"Devin AI",
					"APIs",
					"Migraciones",
					"Despliegues",
				],
				body: (
					<React.Fragment>
						<p>
							Incorporación a <b>Deloitte</b> en marzo de 2026, comenzando con
							formación especializada en <b>Inteligencia Artificial, Python y Angular</b>.
							Desde julio de 2026, asignado al proyecto
							<b> Getnet Platforms – Components Trade – Santander</b>, participando
							en el desarrollo, evolución y automatización de soluciones empresariales
							Full-Stack.
						</p>

						<h3>Automatización y calidad</h3>
						<ul>
							<li>
								Desarrollo de automatizaciones de pruebas en <b>Python</b> mediante
								el framework interno <b>Pytalos</b>.
							</li>
							<li>
								Gestión y seguimiento de flujos de trabajo, mejorando su ejecución,
								mantenimiento y eficiencia.
							</li>
						</ul>

						<h3>Desarrollo Angular y microfrontends</h3>
						<ul>
							<li>
								Implementación de nuevas funcionalidades en distintos
								<b> microfrontends</b>, garantizando su integración y consistencia.
							</li>
							<li>
								Evolución de una <b>librería compartida de Angular</b>,
								incorporando funcionalidades y estandarización de estilos para
								favorecer la reutilización entre equipos y aplicaciones.
							</li>
						</ul>

						<h3>Inteligencia Artificial y productividad</h3>
						<ul>
							<li>
								Integración de herramientas de <b>IA</b> en distintas fases del
								desarrollo: análisis, implementación, testing y documentación.
							</li>
							<li>
								Trabajo con diferentes modelos, agentes y skills, además de
								<b> Devin AI Cloud y Devin AI Desktop</b>, optimizando los procesos
								de ingeniería y la productividad.
							</li>
						</ul>

						<h3>Migraciones, APIs y despliegues</h3>
						<ul>
							<li>
								Colaboración en un proyecto de <b>migración de Salesforce a Angular</b>,
								planificado en seis meses, participando en la adaptación de
								funcionalidades y evolución de la arquitectura.
							</li>
							<li>
								Apoyo en el desarrollo e integración de las <b>APIs necesarias</b>,
								realizando tareas de revisión, validación y seguimiento de sus
								despliegues entre entornos.
							</li>
						</ul>

						<h3>Contribución e impacto</h3>
						<p>
							Contribuyo a la estabilidad y evolución de las plataformas mediante
							automatización, reutilización de componentes, buenas prácticas
							arquitectónicas e incorporación de nuevas tecnologías, fomentando
							la mejora continua y la colaboración entre equipos.
						</p>
					</React.Fragment>
				),
			},
			{
				logo: "/assets/logos/grupoSolutia.png",
				companyLink: "https://www.linkedin.com/company/solutia-innovaworld-technologies/",
				date: "09/11/2023 - 14/03/2026",
				title: "Desarrollador Full-Stack - Grupo Solutia",
				description:
					"Programador Full Stack con experiencia en SQL, Java y desarrollo front-end con Web Components (Lit + Vite), participando en proyectos para el SAS y Mapfre bajo metodologías ágiles.",
				keywords: [
					"Grupo Solutia",
					"Desarrollo Software",
					"Microservicios",
					"Full Stack Developer",
					"DDD",
					"Spring Boot",
					"Lit",
					"Vite",
					"Scrum",
					"JSF",
					"TypeScript",
					"JavaScript",
					"Java 11",
					"Java 21",
				],
				body: (
					<React.Fragment>
						<p>
							Durante mi etapa en <b>Grupo Solutia</b> participé en proyectos de
							gran impacto como <b>Vacunas del SAS</b> y <b>Mapfre</b>, desarrollando
							tanto en cliente como en servidor y colaborando también en tareas de análisis.
						</p>

						<h3>Formación continua</h3>
						<p>
							Me especialicé en el uso de <b>patrones de diseño</b>, destacando la implementación de <b>Factory</b> y <b>Chain of Responsibility</b> para lograr un código más modular, escalable y fácil de mantener. 
							Además, cuento con experiencia en el uso de <b>contenedores Docker</b>, <b> Helm</b> y en el desarrollo de arquitecturas modernas orientadas a la eficiencia y la automatización.
						</p>

						<h3>Proyecto Vacunas (SAS)</h3>
						<ul>
							<li>
								Mantenimiento y evolución de un sistema <b>legacy</b>, trabajando como
								full stack en el front con <b>JSF</b> y <b>JavaScript</b>, y en el
								backend con <b>Java 11</b> sobre <b>Weblogic Oracle</b>.
							</li>
							<li>Mejoras en funcionalidades, resolución de incidencias y gestión de tickets.</li>
							<li>
								Participación en la <b>migración hacia microservicios</b>, aplicando
								principios de <b>DDD (Domain-Driven Design)</b>, separación de
								responsabilidades y uso de diagramas de dominio.
							</li>
							<li>
								En la transformación tecnológica, el backend evolucionó a <b>Java 21</b>
								y el front a <b>Vite + Lit</b> usando <b>TypeScript con Web Components</b>,
								ampliando mi experiencia en entornos modernos.
							</li>
						</ul>

						<h3>Proyecto Mapfre</h3>
						<ul>
							<li>
								Desarrollo backend utilizando <b>Spring</b> en conjunto con el framework
								<b> pui9</b> de Prodevelop, usando <b>Java 21</b> y <b>PostgresSQL</b>.
							</li>
							<li>
								Implementación de <b>historias de usuario</b> bajo <b>Scrum</b>, con
								estimación de esfuerzo y modelado de relaciones en base de datos.
							</li>
							<li>Integración con <b>Vue.js</b> en el front.</li>
						</ul>

						<h3>Impacto</h3>
						<p>
							Consolidé mi perfil como <b>desarrollador fullstack</b>, trabajando desde
							entornos <b>legacy</b> con <b>Java 11</b> y <b>JSF</b>, hasta arquitecturas
							modernas con <b>Java 21</b> y <b>Web Components</b>, aplicando buenas
							prácticas de <b>DDD</b> y metodologías ágiles para entregar soluciones
							escalables y de calidad.
						</p>
					</React.Fragment>
				),
			},
			{
				logo: "/assets/logos/nttdata.png",
				companyLink: "https://www.linkedin.com/company/nttdata/",
				date: "02/03/2023 - 01/07/2023",
				title: "Programador de Prácticas - NTT DATA",
				description:
					"Prácticas de programación en NTT Data, desarrollando visualizaciones para el análisis de datos en el sector SAE.",
				keywords: [
					"NTT DATA",
					"Análisis de datos",
					"ETL",
					"Dashboards",
					"Python",
					"JavaScript",
					"SQL",
					"Pentaho",
				],
				body: (
					<React.Fragment>
						<p>
							Durante mi etapa en <b>NTT DATA</b> participé en el diseño y desarrollo
							de soluciones orientadas al <b>análisis de datos</b> en el sector
							<b> SAE</b>, utilizando herramientas como <b>Pentaho (PDI)</b>,
							<b> SQL</b>, <b>Visual Studio</b>, <b>Python</b> y <b>JavaScript</b>.
						</p>

						<h3>Responsabilidades y logros</h3>
						<ul>
							<li>
								<b>Creación de modelos analíticos</b> y procesos propios para la
								explotación de datos.
							</li>
							<li>
								<b>Desarrollo e integración ETL</b> para facilitar la transformación y
								carga de datos.
							</li>
							<li>
								<b>Implementación de dashboards</b> y visualizaciones interactivas para
								interpretar datos complejos.
							</li>
							<li>
								<b>Optimización de consultas y procesamiento</b> para mejorar la
								eficiencia del análisis.
							</li>
							<li>
								<b>Colaboración bajo metodologías ágiles</b> y soporte al equipo de
								desarrollo.
							</li>
						</ul>

						<p className="text-sm text-gray-500 mt-4">
							<b>Tecnologías y herramientas:</b> Oracle · Pentaho (PDI) · Visual Studio ·
							JavaScript · Python
						</p>
					</React.Fragment>
				),
			},
		],
	},


};

export default INFO;
