import React, { useEffect, useState } from 'react';
import axios from 'axios';
import KnowledgeList from '../components/CRUD/knowledges/knowledgesListComponent';
import KnowledgeForm from '../components/CRUD/knowledges/knowledgesFormComponent';
import { useRouter } from 'next/router';
import NavbarManagerComponent from '../components/CRUD/navbarManagerComponent';

interface Knowledge {
  id: number;
  title: string;
  subtitle: string;
  type: string;
  description: string;
  icon: string;
}

const apiUrl = process.env.API_URL;

const KnowledgesPage: React.FC = () => {
  const router = useRouter();
  const [knowledges, setKnowledges] = useState<Knowledge[]>([]);
  const [showKnowledgeList, setShowKnowledgeList] = useState(true);
  const [selectedKnowledgeId, setSelectedKnowledgeId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Novo estado para controlar a exibição da modal
  const [modalKey, setModalKey] = useState<number>(0);

  const fetchKnowledges = async () => {
    const token = sessionStorage.getItem('accessToken');
    if (!token) {
      router.push('/manager/login');
      return;
    }

    try {
      const response = await axios.get(`${apiUrl}/v1/knowledges`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setKnowledges(response.data);
    } catch (error) {
      console.error('Erro ao obter conhecimentos:', error);
    }
  };

  useEffect(() => {
    fetchKnowledges();
  }, [router, isModalOpen]);

  const handleShowKnowledgeList = () => {
    setSelectedKnowledgeId(null); // Limpa o id selecionado ao mostrar a lista
    setShowKnowledgeList(true);
    setIsModalOpen(false);
  };

  const handleEditKnowledge = (id: number) => {
    setSelectedKnowledgeId(id); // Define o id do apresentacao selecionado para edição
    setShowKnowledgeList(false); // Esconde a lista e mostra o formulário de edição
    setIsModalOpen(true); // Abre a modal quando vamos editar um apresentacao
  };

  const handleDeleteKnowledge = async (id: number) => {
    try {
      const token = sessionStorage.getItem('accessToken');
      if (!token) {
        router.push('/manager/login');
        return;
      }

      await axios.delete(`${apiUrl}/v1/knowledges/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Atualiza a lista de apresentacaos após a exclusão
      setKnowledges((prevKnowledges) => prevKnowledges.filter((knowledge) => knowledge.id !== id));
    } catch (error) {
      console.error('Erro ao excluir apresentacao:', error);
    }
  };

  const handleOpenModal = () => {
    setSelectedKnowledgeId(null); // Limpa o id selecionado ao abrir a modal para novo apresentacao
    setShowKnowledgeList(false); // Esconde a lista e mostra o formulário para novo apresentacao
    setIsModalOpen(true); // Abre a modal definindo o estado como true
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Fecha a modal definindo o estado como false
    setModalKey((prevKey) => prevKey + 1);
  };

  return (
    <div>
      <NavbarManagerComponent />
      {showKnowledgeList ? (
        <>
          <KnowledgeList knowledges={knowledges} onEditKnowledge={handleEditKnowledge} onDeleteKnowledge={handleDeleteKnowledge} />
          <button className="fixed top-12 left-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleOpenModal}>
            Novo
          </button>
        </>
      ) : (
        <KnowledgeForm
          key={modalKey} // Passa a chave para remontar o componente KnowledgeForm
          selectedKnowledgeId={selectedKnowledgeId}
          isEditing={!!selectedKnowledgeId}
          onCloseModal={handleCloseModal} // Passa a função de fechar a modal para o KnowledgeFormComponent
          isModalOpen={isModalOpen} // Passa o estado de exibição da modal para o KnowledgeFormComponent
        />
      )}
    </div>
  );
};


export default KnowledgesPage;
