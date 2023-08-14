import { useQuery } from '@apollo/client'
import GET_ALL_PROJECTS from '../../lib/query/projects'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import LoadingComponent from './loadingComponent'

interface Project {
	id: number
	title: string
	subtitle: string
	description: string
	url: string
	image: string
}

const ProjectsComponent = () => {
	const { loading, error, data } = useQuery(GET_ALL_PROJECTS);
	const [validImages, setValidImages] = useState<boolean[]>([]);

	useEffect(() => {
		const checkImages = async () => {
			const validImagesArr = await Promise.all(
				data.projects.map(async (project: Project) => {
					if (project.image) {
						const response = await fetch(project.image);
						return response.ok;
					}
					return false;
				})
			);
			setValidImages(validImagesArr);
		};

		if (data?.projects) {
			checkImages();
		}
	}, [data]);

	if (loading) {
		return (
			<section id="projects" className="mt-10 mb-10">
				<div className="container mx-auto mt-10">
					<div className="text-center mb-5">
						<h2 className="title-section">Projetos</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-center">
						<p>Carregando...</p>
						<LoadingComponent />
					</div>
				</div>
			</section>
		)
	}
	// if (loading) return <p>Carregando...</p>;
	if (error) {
		console.log(error)
		return <p>Erro ao carregar os dados</p>;
	}

	const projects = data.projects as Project[];

	return (
		<section id="projects" className="mt-10 mb-10">
			<div className="container mx-auto mt-10">
				<div className="text-center mb-5">
					<h2 className="title-section">Projetos</h2>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-center">
					{projects.map((project, index) => (
						<div
							key={project.id}
							className="p-2 card-item cursor-pointer transition duration-300 ease-in-out transform hover:scale-110"
						>
							<div className="card card-text">
								<div className="text-center">
									<h2 className="text-lg font-semibold mb-4 mt-2">{project.title}</h2>
									<p className="text-sm mb-4">{project.description}</p>
								</div>

								{project.image && validImages[index] && (
									<div className="flex justify-center">
										<Image
											src={project.image}
											className="rounded img-project w-54 h-64"
											alt={project.image}
										/>
									</div>
								)}

								<div className="flex flex-col items-center mt-4">
									<a
										href={project.url}
										target="_blank"
										className="dt border border-gray-400 hover:bg-gray-800 hover:text-white hover:border-white p-2 rounded-md"
									>
										Acessar
									</a>
								</div>

							</div>
						</div>
					))}

				</div>
			</div>
		</section>
	);
};

export default ProjectsComponent
