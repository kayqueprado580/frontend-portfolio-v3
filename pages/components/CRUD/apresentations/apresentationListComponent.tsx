import React from 'react';

interface Presentation {
  id: number;
  title: string;
  subtitle: string;
  body: string;
}

interface PresentationListComponentProps {
  presentations: Presentation[];
  onEditPresentation: (id: number) => void; // Função para editar um resumo
  onDeletePresentation: (id: number) => void; // Função para excluir um resumo
}

const PresentationListComponent: React.FC<PresentationListComponentProps> = ({ presentations, onEditPresentation, onDeletePresentation }) => {
  if (!presentations) {
    return (
      <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Apresentação</h2>
      <h3 className="pt-12 text-2xl font-bold mb-4 text-center">Não há apresentações disponíveis</h3>
      </div>
    )
  }
  return (
    <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Apresentação</h2>
      <ul className="space-y-4">
        {presentations.map((presentation) => (
          <li key={presentation.id} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-2">{presentation.title}</h3>
            <p className="text-md mb-2">{presentation.subtitle}</p>
            <p className="text-sm text-gray-500">{presentation.body}</p>
            <div className="flex mt-4">
              <button
                onClick={() => onEditPresentation(presentation.id)} // Chama a função onEditPresentation passando o id do resumo como argumento
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDeletePresentation(presentation.id)} // Chama a função onDeletePresentation passando o id do resumo como argumento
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

export default PresentationListComponent;
