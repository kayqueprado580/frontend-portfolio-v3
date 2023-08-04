import React from 'react';

interface Knowledge {
  id: number;
  title: string;
  subtitle: string;
  type: string;
  description: string;
  icon: string;
}

interface KnowledgeListComponentProps {
  knowledges: Knowledge[];
  onEditKnowledge: (id: number) => void; // Função para editar um resumo
  onDeleteKnowledge: (id: number) => void; // Função para excluir um resumo
}

const KnowledgeListComponent: React.FC<KnowledgeListComponentProps> = ({ knowledges, onEditKnowledge, onDeleteKnowledge }) => {
  if (!knowledges) {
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
        {knowledges.map((knowledge) => (
          <li key={knowledge.id} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-2">Titulo: {knowledge.title}</h3>
            <p className="text-md mb-2">Subtitulo: {knowledge.subtitle}</p>
            <p className="text-md mb-2">Tipo: {knowledge.type}</p>
            <p className="text-md mb-2">Descrição: {knowledge.description}</p>
            <p className="text-sm text-gray-500">Icone: {knowledge.icon}</p>
            <div className="flex mt-4">
              <button
                onClick={() => onEditKnowledge(knowledge.id)} // Chama a função onEditKnowledge passando o id do resumo como argumento
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDeleteKnowledge(knowledge.id)} // Chama a função onDeleteKnowledge passando o id do resumo como argumento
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

export default KnowledgeListComponent;
