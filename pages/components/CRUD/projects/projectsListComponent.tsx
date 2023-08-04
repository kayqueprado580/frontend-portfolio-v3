import React from 'react';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  image: string;
}

interface ProjectListComponentProps {
  projects: Project[];
  onEditProject: (id: number) => void;
  onDeleteProject: (id: number) => void;
}

const ProjectListComponent: React.FC<ProjectListComponentProps> = ({ projects, onEditProject, onDeleteProject }) => {
  if (!projects) {
    return (
      <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Projetos</h2>
      <h3 className="pt-12 text-2xl font-bold mb-4 text-center">Não há projetos disponíveis</h3>
      </div>
    )
  }
  return (
    <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Projetos</h2>
      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.id} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-2">Titulo: {project.title}</h3>
            <p className="text-md mb-2">Subtitulo: {project.subtitle}</p>
            <p className="text-md mb-2">Descrição: {project.description}</p>
            <p className="text-md mb-2">URL: {project.url}</p>
            {/* <p className="text-md mb-2">Imagem: {project.image}</p> */}
            {project.image && <img src={project.image} alt="Imagem Atual" className="w-40 h-40 object-contain border border-gray-300 rounded-md" />}
            <div className="flex mt-4">
              <button
                onClick={() => onEditProject(project.id)} // Chama a função onEditProject passando o id do resumo como argumento
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDeleteProject(project.id)} // Chama a função onDeleteProject passando o id do resumo como argumento
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
              >
                Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>

    </div>
  );
};

export default ProjectListComponent;
