import { useState, useEffect } from 'react';
import Link from 'next/link'

const Navbar = () => {
	const [isNavbarVisible, setIsNavbarVisible] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

	const toggleMobileMenu = () => {
		console.log('Toggle mobile menu clicked');
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	return (
		<nav
			className={`fixed top-0 left-0 w-full bg-white border-b border-gray-400 dark:bg-gray-900 bg-opacity-90 
    transition-all ease-in-out duration-300 ${isNavbarVisible ? 'transform translateY(0) z-10' : 'transform -translate-y-full z-0'
				}`}
		>
			<div className="bg-white border-gray-400 dark:bg-gray-900 bg-opacity-90">
				<div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
					<ul className="flex p-4 md:p-0 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0">
						<li className="block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<Link className="nav-link active" aria-current="page" aria-disabled="true" href="/">
								<i className="fas fa-home fa-1x "></i>
							</Link>
						</li>
					</ul>
					<div>
						<button
							onClick={toggleMobileMenu}
							className="block text-gray-900 hover:text-blue-700 focus:text-blue-700 focus:outline-none"
						>
							<svg
								className="w-6 h-6 fill-current"
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
							>
								{isMobileMenuOpen ? (
									<path
										fillRule="evenodd"
										clipRule="evenodd"
										d="M2 6C2 5.44772 2.44772 5 3 5H21C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H3C2.44772 7 2 6.55228 2 6ZM2 12C2 11.4477 2.44772 11 3 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H3C2.44772 13 2 12.5523 2 12ZM21 17H3C2.44772 17 2 17.4477 2 18C2 18.5523 2.44772 19 3 19H21C21.5523 19 22 18.5523 22 18C22 17.4477 21.5523 17 21 17Z"
									/>
								) : (
									<path
										fillRule="evenodd"
										clipRule="evenodd"
										d="M1 3C1 2.44772 1.44772 2 2 2H22C22.5523 2 23 2.44772 23 3C23 3.55228 22.5523 4 22 4H2C1.44772 4 1 3.55228 1 3ZM1 10C1 9.44772 1.44772 9 2 9H22C22.5523 9 23 9.44772 23 10C23 10.5523 22.5523 11 22 11H2C1.44772 11 1 10.5523 1 10ZM1 17C1 16.4477 1.44772 16 2 16H22C22.5523 16 23 16.4477 23 17C23 17.5523 22.5523 18 22 18H2C1.44772 18 1 17.5523 1 17Z"
									/>
								)}
							</svg>
						</button>
					</div>

					{isMobileMenuOpen && (
						<ul className="font-medium md:flex flex-col p-4 md:p-0 mt-4 
				border border-gray-100 rounded-lg bg-gray-50 
				md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white 
				dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
							<li>
								<Link
									href="#about"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
								>
									Sobre
								</Link>
							</li>
							<li>
								<Link
									href="#skills"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
								>
									Conhecimentos
								</Link>
							</li>
							<li>
								<Link
									href="#projects"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
								>
									Projetos
								</Link>
							</li>
							<li>
								<Link
									href="#contact"
									className="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
								>
									Contato
								</Link>
							</li>
						</ul>
					)}
				</div>
			</div>
		</nav>
	);
};

export default Navbar;