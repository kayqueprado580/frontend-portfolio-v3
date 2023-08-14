const NavbarSummary = () => {
	return (
		<nav className="hidden w-full md:block md:w-auto fixed-header">
			<div className="container justify-center">
				<div className="navbar-collapse">
					<ul className="menu-index-wrapper flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-2">
						<li className="menu-index-item block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<a className="nav-link" href="#about">
								Sobre
							</a>
						</li>
						<li className="menu-index-item block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<a className="nav-link" href="#skills">
								Conhecimentos
							</a>
						</li>
						<li className="menu-index-item block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<a className="nav-link" href="#projects">
								Projetos
							</a>
						</li>
						<li className="menu-index-item block py-2 pl-3 pr-4 rounded md:bg-transparent md:p-0">
							<a className="nav-link" href="#contact">
								Contato
							</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default NavbarSummary;