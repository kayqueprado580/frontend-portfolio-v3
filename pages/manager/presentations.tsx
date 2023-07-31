import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PresentationList from '../components/CRUD/apresentations/apresentationListComponent';
import PresentationForm from '../components/CRUD/apresentations/apresentationFormComponent';
import { useRouter } from 'next/router';
import NavbarManagerComponent from '../components/CRUD/navbarManagerComponent';

interface Presentation {
  id: number;
  title: string;
  subtitle: string;
  body: string;
}

const apiUrl = process.env.API_URL;

const PresentationsPage: React.FC = () => {
  const router = useRouter();
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [showPresentationList, setShowPresentationList] = useState(true);
  const [selectedPresentationId, setSelectedPresentationId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Novo estado para controlar a exibição da modal
  const [modalKey, setModalKey] = useState<number>(0);

  const fetchPresentations = async () => {
    const token = sessionStorage.getItem('accessToken');
    if (!token) {
      router.push('/manager/login');
      return;
    }

    try {
      const response = await axios.get(`${apiUrl}/v1/presentations`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPresentations(response.data);
    } catch (error) {
      console.error('Erro ao obter apresentacaos:', error);
    }
  };

  useEffect(() => {
    fetchPresentations();
  }, [router, isModalOpen]);

  const handleShowPresentationList = () => {
    setSelectedPresentationId(null); // Limpa o id selecionado ao mostrar a lista
    setShowPresentationList(true);
    setIsModalOpen(false);
  };

  const handleEditPresentation = (id: number) => {
    setSelectedPresentationId(id); // Define o id do apresentacao selecionado para edição
    setShowPresentationList(false); // Esconde a lista e mostra o formulário de edição
    setIsModalOpen(true); // Abre a modal quando vamos editar um apresentacao
  };

  const handleDeletePresentation = async (id: number) => {
    try {
      const token = sessionStorage.getItem('accessToken');
      if (!token) {
        router.push('/manager/login');
        return;
      }

      await axios.delete(`${apiUrl}/v1/presentations/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Atualiza a lista de apresentacaos após a exclusão
      setPresentations((prevPresentations) => prevPresentations.filter((presentation) => presentation.id !== id));
    } catch (error) {
      console.error('Erro ao excluir apresentacao:', error);
    }
  };

  const handleOpenModal = () => {
    setSelectedPresentationId(null); // Limpa o id selecionado ao abrir a modal para novo apresentacao
    setShowPresentationList(false); // Esconde a lista e mostra o formulário para novo apresentacao
    setIsModalOpen(true); // Abre a modal definindo o estado como true
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Fecha a modal definindo o estado como false
    setModalKey((prevKey) => prevKey + 1);
  };

  return (
    <div>
      <NavbarManagerComponent />
      {showPresentationList ? (
        <>
          <PresentationList presentations={presentations} onEditPresentation={handleEditPresentation} onDeletePresentation={handleDeletePresentation} />
          <button className="fixed top-12 left-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleOpenModal}>
            Novo Apresentação
          </button>
        </>
      ) : (
        <PresentationForm
          key={modalKey} // Passa a chave para remontar o componente PresentationForm
          selectedPresentationId={selectedPresentationId}
          isEditing={!!selectedPresentationId}
          onCloseModal={handleCloseModal} // Passa a função de fechar a modal para o PresentationFormComponent
          isModalOpen={isModalOpen} // Passa o estado de exibição da modal para o PresentationFormComponent
        />
      )}
    </div>
  );
};


export default PresentationsPage;
