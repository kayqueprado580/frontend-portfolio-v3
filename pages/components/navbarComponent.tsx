import { useState, useEffect } from 'react';
import Link from 'next/link'

const Navbar = () => {
	const [isNavbarVisible, setIsNavbarVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const scrollY = window.scrollY;
			const showNavbarThreshold = 100;

			if (scrollY > showNavbarThreshold) {
				setIsNavbarVisible(true);
			} else {
				setIsNavbarVisible(false);
			}
		};

		window.addEventListener('scroll', handleScroll);
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	return (
		<nav
			className={`fixed top-0 left-0 w-full bg-white border-b border-gray-400 dark:bg-gray-900 bg-opacity-90 
    transition-all ease-in-out duration-300 ${isNavbarVisible ? 'transform translateY(0) z-10' : 'transform -translate-y-full z-0'}`}
		>
			<div className="bg-white border-gray-400 dark:bg-gray-900 bg-opacity-90">
				<div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
					<ul className="flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0">
						<li className=" block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<Link className="nav-link active" aria-current="page" aria-disabled="true" href="/" >
								<i className="fas fa-home fa-1x "></i>
							</Link>
						</li>
					</ul>
					<div className="hidden w-full md:block md:w-auto" id="navbar-default">
						<ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
							<li>
								<Link href="#about"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
									Sobre</Link>
							</li>
							<li>
								<Link href="#skills"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
									Skills</Link>
							</li>
							<li>
								<Link href="#projects"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
									Projetos</Link>
							</li>
							<li>
								<Link href="#contact"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
									Contato</Link>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
