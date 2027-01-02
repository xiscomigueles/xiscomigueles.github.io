import React from "react";

const INFO = {
	nav_bar: {
		home: "Home",
		about: "About Me",
		projects: "Achievements",
		contact: "Contact",
		MoreProjects: "View all projects -->",
		based_on: "Based on © 2023 Tharindu.dev. All rights reserved.",
	},

	card_headers: {
		works: "Work Experience",
		studies: "Education",
		other_studies: "Additional Information",
		articles: "Professional Experience",
	},

	socials_content: {
		github: "GitHub Projects",
		linkedin: "Professional LinkedIn Profile",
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
		title: "Software Engineer | Java & Full-Stack Developer",
		description:
			"Software developer specializing in Java, with strong knowledge of Angular and Python, and experience in TypeScript, JavaScript, Node.js, SQL, JSF, and Docker. I have knowledge of software architecture, design patterns, DDD, and microservices, along with experience in agile methodologies and integrating agentic AI through skills and automations.\n\nI am known for solving problems, proposing innovative solutions, and working well in teams, with a commitment to best practices, code quality, and continuous learning.",
	},

	about: {
		title: "Francisco Javier Migueles - Code geek with a gamer’s soul.",
		description:
			"Throughout my career, I have contributed to personal projects, open-source collaborations on GitHub, and professional software development, gaining experience and a broad perspective on software engineering.\n\nI enjoy tackling technical challenges, solving problems, and exploring new ways to build software. I am especially interested in software architecture, microservices, and applying artificial intelligence through agentic tools and automations.\n\nOutside of work, I am passionate about game development. I enjoy taking part in game jams and creating small projects, with the goal of publishing my own games on Steam someday.",
	},

	studies: [
		{
			title: "Software Engineering - Computer Engineering",
			institution: "University of Seville",
			timeframe: "September 2019 - July 2023",
			logo: "/assets/logos/logo_us.png",
		},
	],
	other_studies: [
		{
			title: "English Level B1",
			institution: "Cambridge",
			timeframe: "July 2018",
			logo: "/assets/logos/cambridge.png",
		},
		{
			title: "Driver’s License B",
			institution: "DGT",
			timeframe: "March 2023",
			logo: "/assets/logos/dgt.png",
		},
	],

	contact_header: {
		header: "Shall we work together?",
		line_one:
			"Thank you for visiting my portfolio. If you have any questions, suggestions, or simply want to chat about technology, video games, or any other topic, feel free to contact me by email.",
		line_two:
			"Here you can find my CV in PDF format and my LinkedIn profile. I look forward to hearing from you soon!",
	},

	projects_header: {
		header: "My Featured Projects",
		description:
			"Throughout my journey as a developer, I have carried out several personal and collaborative projects, combining originality, creativity, and a practical approach to solving real-world problems. From web applications to small video games, each project has been an opportunity to learn, experiment, and grow professionally, decisively contributing to my evolution as a developer.",
	},

	projects: [
		{
			title: "FoodCheck",
			description:
				"FoodCheck is a PWA that allows users to filter and compare food products according to their preferences, diets, and intolerances. Collaborative project developed in Python with Django.",
			logo: "/assets/logos/foodcheck.png",
			linkText: "View on GitHub",
			link: "https://github.com/ispp-FoodCheck/FoodCheck",
		},
		{
			title: "Phonetic",
			description:
				"Development of a web platform for selling mobile accessories from different brands, ranging from phone cases to VR headsets. Collaborative project developed in Python with Django.",
			logo: "https://cdn.worldvectorlogo.com/logos/django.svg",
			linkText: "Private Repository",
			link: "#",
		},

		{
			title: "Project REMORY",
			description:
				"Group project for requirements elicitation for a consultancy, where both a System Analysis and a System Requirements Specification were developed using UML modeling, interviews, and other techniques.",
			logo: "/assets/logos/logo_us.png",
			linkText: "View on GitHub",
			link: "https://github.com/TheNeoStormZ/super-REMORY",
		},

		{
			title: "Decide",
			description:
				"This collaborative project, developed in Python with Django, involved several groups working on different tasks for an external project. The goal was to build a secure electronic voting platform that guarantees fundamental aspects such as anonymity and vote secrecy.",
			logo: "https://cdn.worldvectorlogo.com/logos/docker-4.svg",
			linkText: "View on GitHub",
			link: "https://github.com/Villanueva-del-Trabuco-EGC/decide",
		},

		{
			title: "Dwarf",
			description:
				"Implementation of the board game Dwarf into a web platform developed with Spring Framework using the PetClinic template. Collaborative project developed with Java and JSP.",
			logo: "https://cdn.worldvectorlogo.com/logos/spring-3.svg",
			linkText: "View on GitHub",
			link: "https://github.com/gii-is-DP1/dp1-2021-2022-l8-5",
		},
		{
			title: "Feria CBD",
			description:
				"Project for the Database Complement course in the Software Engineering degree. A web application was developed to search for and locate booths at the Seville Fair. Collaborative project developed in Python with Django and MongoDB.",
			logo: "/assets/logos/MongoDB.png",
			linkText: "View on GitHub",
			link: "https://github.com/DiegoRuizGil/Feria_CBD",
		},
		{
			title: "Gus Gus",
			description:
				"Development of a 2D video game as the final degree project, implemented in Unity with C# and built for desktop. The game is based on randomly generated mazes where the player must complete levels while facing enemies in the shortest time possible.",
			logo: "/assets/logos/gusgus.png",
			linkText: "View on GitHub",
			link: "https://github.com/TFG-Framigdom/GusGus",
		},
		{
			title: "Let me in Piss",
			description:
				"2D video game developed during Málaga Jam 2024 with the theme 'Make me laugh.' The game consists of reaching a destination by overcoming a series of humorous mini-games along the way. Collaborative project created in Unity with C#.",
			logo: "/assets/logos/itchio.png",
			linkText: "View on Itchio",
			link: "https://diegorg64.itch.io/let-me-in-piss",
		},
		{
			title: "Static",
			description:
				"2D video game developed during the October Jam 2025, featuring a horror theme based on the concept “TV static.” It's a walking simulator where the player explores a mysterious house to uncover what really happened. A collaborative project created in Godot using GDScript.",
			logo: "/assets/logos/itchio.png",
			linkText: "View en Itchio",
			link: "https://xiscomigueles.itch.io/staticjam",
		}
	],
	courses_header: {
		title: "Completed Courses",
	},
	courses: [
		{ name: "SOLID Design Patterns", diploma: "/assets/documents/diplomas/SOLID.png" },
		{ name: "Docker Containers", diploma: "/assets/documents/diplomas/Docker.png" },
		{ name: "Jakarta EE", diploma: "/assets/documents/diplomas/JakartaEE.png" },
		{ name: "Helm", diploma: "/assets/documents/diplomas/Helm.png" },
		{ name: "Istio", diploma: "/assets/documents/diplomas/Istio.png" },
		{ name: "Kubernetes", diploma: "/assets/documents/diplomas/Kubernetes.png" },
		{ name: "Python PCAP: Certified Associate in Python Programming", diploma: "/assets/documents/diplomas/PCAP.png" },
	],
	articles: {
		title: "Professional Experience",
		readButton: "Read More",
		list: [
			{
				logo: "/assets/logos/deloitte.jpg",
				companyLink: "https://www.deloitte.com/",
				date: "15/03/2026 - Present",
				title: "Full-Stack Developer - Deloitte",
				description:
					"Joined Deloitte in March 2026, completing specialized training in Artificial Intelligence, Python, and Angular before joining Getnet Platforms - Components Trade - Santander in July.",
				keywords: [
					"Deloitte",
					"Getnet Platforms",
					"Full-Stack",
					"Angular",
					"Microfrontends",
					"Python",
					"Pytalos",
					"Test Automation",
					"Artificial Intelligence",
					"AI Agents",
					"Skills",
					"Devin AI",
					"APIs",
					"Migrations",
					"Deployments",
				],
				body: (
					<React.Fragment>
						<p>
							I joined <b>Deloitte</b> in March 2026, starting with specialized
							training in <b>Artificial Intelligence, Python, and Angular</b>.
							Since July 2026, I have been assigned to the
							<b> Getnet Platforms – Components Trade – Santander</b> project,
							contributing to the development, evolution, and automation of
							enterprise Full-Stack solutions.
						</p>

						<h3>Test Automation and Quality</h3>
						<ul>
							<li>
								Development of test automation in <b>Python</b> using the
								company&apos;s internal <b>Pytalos</b> framework.
							</li>
							<li>
								Workflow tracking and management, improving execution,
								maintenance, and efficiency.
							</li>
						</ul>

						<h3>Angular Development and Microfrontends</h3>
						<ul>
							<li>
								Implementation of new features across multiple
								<b> microfrontends</b>, ensuring integration and consistency.
							</li>
							<li>
								Evolution of a <b>shared Angular library</b>, incorporating new
								functionality and style standardization to support reuse across
								teams and applications.
							</li>
						</ul>

						<h3>Artificial Intelligence and Productivity</h3>
						<ul>
							<li>
								Integration of <b>AI tools</b> across multiple stages of
								development: analysis, implementation, testing, and documentation.
							</li>
							<li>
								Work with different models, agents, and skills, as well as
								<b> Devin AI Cloud and Devin AI Desktop</b>, optimizing engineering
								processes and productivity.
							</li>
						</ul>

						<h3>Migration, APIs, and Deployments</h3>
						<ul>
							<li>
								Collaboration on a <b>Salesforce-to-Angular migration</b> planned
								for six months, contributing to feature adaptation and architecture
								evolution.
							</li>
							<li>
								Support for the development and integration of <b>required APIs</b>,
								including review, validation, and monitoring of deployments across
								different environments.
							</li>
						</ul>

						<h3>Contribution and Impact</h3>
						<p>
							I contribute to platform stability and evolution through automation,
							component reuse, strong architectural practices, and the adoption of
							new technologies, encouraging continuous improvement and collaboration
							across teams.
						</p>
					</React.Fragment>
				),
			},
			{
				logo: "/assets/logos/grupoSolutia.png",
				companyLink: "https://www.linkedin.com/company/solutia-innovaworld-technologies/",
				date: "09/11/2023 - 14/03/2026",
				title: "Full-Stack Developer - Grupo Solutia",
				description:
					"Full Stack Developer with experience in SQL, Java, and front-end development with Web Components (Lit + Vite). Contributed to SAS and Mapfre projects under agile methodologies.",
				keywords: [
					"Grupo Solutia",
					"Software Development",
					"Microservices",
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
							During my time at <b>Grupo Solutia</b>, I participated in
							large-scale projects such as <b>SAS Vaccination System</b> and
							<b> Mapfre</b>, working both on client and server side while also
							collaborating in analysis tasks.
						</p>

						<h3>Continuous Learning</h3>
						<p>
							I specialized in <b>design patterns</b>, with a strong focus on implementing the <b>Factory</b> and <b>Chain of Responsibility</b> patterns to achieve more modular, scalable, and maintainable code. 
							I also have experience working with <b>Docker containers</b>, <b> Helm</b>, and modern architectures aimed at efficiency and automation.
						</p>

						<h3>Vaccines Project (SAS)</h3>
						<ul>
							<li>
								Maintenance and evolution of a <b>legacy system</b>, working full
								stack with <b>JSF</b> and <b>JavaScript</b> on the front, and
								<b> Java 11</b> with <b>Weblogic Oracle</b> on the backend.
							</li>
							<li>
								Implemented new features, resolved incidents, and handled ticket
								management.
							</li>
							<li>
								Contributed to the <b>migration to microservices</b>, applying
								<b> DDD (Domain-Driven Design)</b>, responsibility separation,
								and domain diagrams.
							</li>
							<li>
								During the technological transformation, the backend evolved to
								<b> Java 21</b> and the front end to <b>Vite + Lit</b> with
								<b> TypeScript + Web Components</b>, expanding my expertise with
								modern stacks.
							</li>
						</ul>

						<h3>Mapfre Project</h3>
						<ul>
							<li>
								Backend development using <b>Spring</b> together with the
								<b> pui9</b> framework from Prodevelop, with <b>Java 21</b> and
								<b> PostgreSQL</b>.
							</li>
							<li>
								Implemented <b>user stories</b> under <b>Scrum</b>, including
								effort estimation and database relationship modeling.
							</li>
							<li>Frontend integration with <b>Vue.js</b>.</li>
						</ul>

						<h3>Impact</h3>
						<p>
							I strengthened my profile as a <b>full stack developer</b>, working
							from <b>legacy environments</b> with <b>Java 11</b> and <b>JSF</b> to
							modern architectures with <b>Java 21</b> and <b>Web Components</b>,
							applying <b>DDD</b> best practices and agile methodologies to deliver
							scalable, high-quality solutions.
						</p>
					</React.Fragment>
				),
			},
			{
				logo: "/assets/logos/nttdata.png",
				companyLink: "https://www.linkedin.com/company/nttdata/",
				date: "03/02/2023 - 07/01/2023",
				title: "Intern Developer - NTT DATA",
				description:
					"Programming internship at NTT DATA, developing data analysis visualizations in the SAE sector.",
				keywords: [
					"NTT DATA",
					"Data Analysis",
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
							During my time at <b>NTT DATA</b>, I worked on designing and
							developing solutions focused on <b>data analysis</b> in the
							<b> SAE sector</b>, using tools such as <b>Pentaho (PDI)</b>,
							<b> SQL</b>, <b>Visual Studio</b>, <b>Python</b>, and
							<b> JavaScript</b>.
						</p>

						<h3>Responsibilities and Achievements</h3>
						<ul>
							<li>
								<b>Designed analytical models</b> and custom processes for data
								exploitation.
							</li>
							<li>
								<b>Developed and integrated ETL</b> processes to enable data
								transformation and loading.
							</li>
							<li>
								<b>Implemented dashboards</b> and interactive visualizations to
								interpret complex datasets.
							</li>
							<li>
								<b>Optimized queries and processing</b> to improve efficiency.
							</li>
							<li>
								<b>Collaborated under agile methodologies</b> and supported the
								development team.
							</li>
						</ul>

						<p className="text-sm text-gray-500 mt-4">
							<b>Technologies & Tools:</b> Oracle · Pentaho (PDI) · Visual Studio
							· JavaScript · Python
						</p>
					</React.Fragment>
				),
			},
		],
	},

};

export default INFO;
