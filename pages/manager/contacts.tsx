import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ContactList from '../components/CRUD/contacts/contactsListComponent';
import ContactForm from '../components/CRUD/contacts/contactsFormComponent';
import { useRouter } from 'next/router';
import NavbarManagerComponent from '../components/CRUD/navbarManagerComponent';

interface Contact {
  id: number;
  linkedin: string;
  linkedin_url: string;
  github: string;
  github_url: string;
  locate: string;
  phone: string;
  email: string;
}

const apiUrl = process.env.API_URL;

const ContactsPage: React.FC = () => {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [showContactList, setShowContactList] = useState(true);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Novo estado para controlar a exibição da modal
  const [modalKey, setModalKey] = useState<number>(0);

  const fetchContacts = async () => {
    const token = sessionStorage.getItem('accessToken');
    if (!token) {
      router.push('/manager/login');
      return;
    }

    try {
      const response = await axios.get(`${apiUrl}/v1/contacts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts(response.data);
    } catch (error) {
      console.error('Erro ao obter contatos:', error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [router, isModalOpen]);

  const handleShowContactList = () => {
    setSelectedContactId(null); // Limpa o id selecionado ao mostrar a lista
    setShowContactList(true);
    setIsModalOpen(false);
  };

  const handleEditContact = (id: number) => {
    setSelectedContactId(id); // Define o id do apresentacao selecionado para edição
    setShowContactList(false); // Esconde a lista e mostra o formulário de edição
    setIsModalOpen(true); // Abre a modal quando vamos editar um apresentacao
  };

  const handleDeleteContact = async (id: number) => {
    try {
      const token = sessionStorage.getItem('accessToken');
      if (!token) {
        router.push('/manager/login');
        return;
      }

      await axios.delete(`${apiUrl}/v1/contacts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Atualiza a lista de apresentacaos após a exclusão
      setContacts((prevContacts) => prevContacts.filter((contact) => contact.id !== id));
    } catch (error) {
      console.error('Erro ao excluir apresentacao:', error);
    }
  };

  const handleOpenModal = () => {
    setSelectedContactId(null); // Limpa o id selecionado ao abrir a modal para novo apresentacao
    setShowContactList(false); // Esconde a lista e mostra o formulário para novo apresentacao
    setIsModalOpen(true); // Abre a modal definindo o estado como true
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Fecha a modal definindo o estado como false
    setModalKey((prevKey) => prevKey + 1);
  };

  return (
    <div>
      <NavbarManagerComponent />
      {showContactList ? (
        <>
          <ContactList contacts={contacts} onEditContact={handleEditContact} onDeleteContact={handleDeleteContact} />
          <button className="fixed top-12 left-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleOpenModal}>
            Novo
          </button>
        </>
      ) : (
        <ContactForm
          key={modalKey} // Passa a chave para remontar o componente ContactForm
          selectedContactId={selectedContactId}
          isEditing={!!selectedContactId}
          onCloseModal={handleCloseModal} // Passa a função de fechar a modal para o ContactFormComponent
          isModalOpen={isModalOpen} // Passa o estado de exibição da modal para o ContactFormComponent
        />
      )}
    </div>
  );
};


export default ContactsPage;
