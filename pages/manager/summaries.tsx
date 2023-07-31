import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SummaryList from '../components/CRUD/summaries/summaryListComponent';
import SummaryForm from '../components/CRUD/summaries/summaryFormComponent';
import { useRouter } from 'next/router';
import NavbarManagerComponent from '../components/CRUD/navbarManagerComponent';

interface Summary {
  id: number;
  title: string;
  subtitle: string;
  body: string;
}

const apiUrl = process.env.API_URL;

const SummariesPage: React.FC = () => {
  const router = useRouter();
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [showSummaryList, setShowSummaryList] = useState(true);
  const [selectedSummaryId, setSelectedSummaryId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Novo estado para controlar a exibição da modal
  const [modalKey, setModalKey] = useState<number>(0);

  const fetchSummaries = async () => {
    const token = sessionStorage.getItem('accessToken');
    if (!token) {
      router.push('/manager/login');
      return;
    }

    try {
      const response = await axios.get(`${apiUrl}/v1/summaries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSummaries(response.data);
    } catch (error) {
      console.error('Erro ao obter resumos:', error);
    }
  };

  useEffect(() => {
    fetchSummaries();
  }, [router, isModalOpen]);

  const handleShowSummaryList = () => {
    setSelectedSummaryId(null); // Limpa o id selecionado ao mostrar a lista
    setShowSummaryList(true);
    setIsModalOpen(false);
  };

  const handleEditSummary = (id: number) => {
    setSelectedSummaryId(id); // Define o id do resumo selecionado para edição
    setShowSummaryList(false); // Esconde a lista e mostra o formulário de edição
    setIsModalOpen(true); // Abre a modal quando vamos editar um resumo
  };

  const handleDeleteSummary = async (id: number) => {
    try {
      const token = sessionStorage.getItem('accessToken');
      if (!token) {
        router.push('/manager/login');
        return;
      }

      await axios.delete(`${apiUrl}/v1/summaries/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Atualiza a lista de resumos após a exclusão
      setSummaries((prevSummaries) => prevSummaries.filter((summary) => summary.id !== id));
    } catch (error) {
      console.error('Erro ao excluir resumo:', error);
    }
  };

  const handleOpenModal = () => {
    setSelectedSummaryId(null); // Limpa o id selecionado ao abrir a modal para novo resumo
    setShowSummaryList(false); // Esconde a lista e mostra o formulário para novo resumo
    setIsModalOpen(true); // Abre a modal definindo o estado como true
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Fecha a modal definindo o estado como false
    setModalKey((prevKey) => prevKey + 1);
  };

  return (
    <div>
      <NavbarManagerComponent />
      {showSummaryList ? (
        <>
          <SummaryList summaries={summaries} onEditSummary={handleEditSummary} onDeleteSummary={handleDeleteSummary} />
          <button className="fixed top-12 left-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleOpenModal}>
            Novo Resumo
          </button>
        </>
      ) : (
        <SummaryForm
          key={modalKey} // Passa a chave para remontar o componente SummaryForm
          selectedSummaryId={selectedSummaryId}
          isEditing={!!selectedSummaryId}
          onCloseModal={handleCloseModal} // Passa a função de fechar a modal para o SummaryFormComponent
          isModalOpen={isModalOpen} // Passa o estado de exibição da modal para o SummaryFormComponent
        />
      )}
    </div>
  );
};


export default SummariesPage;
