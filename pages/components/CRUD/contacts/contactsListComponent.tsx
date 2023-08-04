import React from 'react';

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

interface ContactListComponentProps {
  contacts: Contact[];
  onEditContact: (id: number) => void; // Função para editar um resumo
  onDeleteContact: (id: number) => void; // Função para excluir um resumo
}

const ContactListComponent: React.FC<ContactListComponentProps> = ({ contacts, onEditContact, onDeleteContact }) => {
  if (!contacts) {
    return (
      <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">NO DATA</h2>
      </div>
    )
  }
  return (
    <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Conhecimentos</h2>
      <ul className="space-y-4">
        {contacts.map((contact) => (
          <li key={contact.id} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-2">Linkedin: {contact.linkedin}</h3>
            <p className="text-md mb-2">Linkedin URL: {contact.linkedin_url}</p>
            <p className="text-md mb-2">Github: {contact.github}</p>
            <p className="text-md mb-2">Github URL: {contact.github_url}</p>
            <p className="text-md mb-2">Localização: {contact.locate}</p>
            <p className="text-md mb-2">Telefone: {contact.phone}</p>
            <p className="text-md mb-2">Email: {contact.email}</p>
            <div className="flex mt-4">
              <button
                onClick={() => onEditContact(contact.id)} // Chama a função onEditContact passando o id do resumo como argumento
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDeleteContact(contact.id)} // Chama a função onDeleteContact passando o id do resumo como argumento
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

export default ContactListComponent;
