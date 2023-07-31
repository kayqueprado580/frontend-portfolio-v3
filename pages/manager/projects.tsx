import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProjectList from '../components/CRUD/projects/projectsListComponent';
import ProjectForm from '../components/CRUD/projects/projectsFormComponent';
import { useRouter } from 'next/router';
import NavbarManagerComponent from '../components/CRUD/navbarManagerComponent';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  image: string;
}

const apiUrl = process.env.API_URL;

const ProjectsPage: React.FC = () => {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showProjectList, setShowProjectList] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Novo estado para controlar a exibição da modal
  const [modalKey, setModalKey] = useState<number>(0);

  const fetchProjects = async () => {
    const token = sessionStorage.getItem('accessToken');
    if (!token) {
      router.push('/manager/login');
      return;
    }

    try {
      const response = await axios.get(`${apiUrl}/v1/projects`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProjects(response.data);
    } catch (error) {
      console.error('Erro ao obter contatos:', error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [router, isModalOpen]);

  const handleShowProjectList = () => {
    setSelectedProjectId(null); // Limpa o id selecionado ao mostrar a lista
    setShowProjectList(true);
    setIsModalOpen(false);
  };

  const handleEditProject = (id: number) => {
    setSelectedProjectId(id); // Define o id do apresentacao selecionado para edição
    setShowProjectList(false); // Esconde a lista e mostra o formulário de edição
    setIsModalOpen(true); // Abre a modal quando vamos editar um apresentacao
  };

  const handleDeleteProject = async (id: number) => {
    try {
      const token = sessionStorage.getItem('accessToken');
      if (!token) {
        router.push('/manager/login-manager');
        return;
      }

      await axios.delete(`${apiUrl}/v1/projects/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Atualiza a lista de apresentacaos após a exclusão
      setProjects((prevProjects) => prevProjects.filter((project) => project.id !== id));
    } catch (error) {
      console.error('Erro ao excluir apresentacao:', error);
    }
  };

  const handleOpenModal = () => {
    setSelectedProjectId(null); // Limpa o id selecionado ao abrir a modal para novo apresentacao
    setShowProjectList(false); // Esconde a lista e mostra o formulário para novo apresentacao
    setIsModalOpen(true); // Abre a modal definindo o estado como true
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Fecha a modal definindo o estado como false
    setModalKey((prevKey) => prevKey + 1);
  };

  return (
    <div>
      <NavbarManagerComponent />
      {showProjectList ? (
        <>
          <ProjectList projects={projects} onEditProject={handleEditProject} onDeleteProject={handleDeleteProject} />
          <button className="fixed top-12 left-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleOpenModal}>
            Novo
          </button>
        </>
      ) : (
        <ProjectForm
          key={modalKey} // Passa a chave para remontar o componente ProjectForm
          selectedProjectId={selectedProjectId}
          isEditing={!!selectedProjectId}
          onCloseModal={handleCloseModal} // Passa a função de fechar a modal para o ProjectFormComponent
          isModalOpen={isModalOpen} // Passa o estado de exibição da modal para o ProjectFormComponent
        />
      )}
    </div>
  );
};


export default ProjectsPage;
