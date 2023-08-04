import React from 'react';

interface Summary {
  id: number;
  title: string;
  subtitle: string;
  body: string;
}

interface SummaryListComponentProps {
  summaries: Summary[];
  onEditSummary: (id: number) => void; // Função para editar um resumo
  onDeleteSummary: (id: number) => void; // Função para excluir um resumo
}

const SummaryListComponent: React.FC<SummaryListComponentProps> = ({ summaries, onEditSummary, onDeleteSummary }) => {
  if (!summaries) {
    return (
      <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">NO DATA</h2>
      </div>
    )
  }
  return (
    <div className="border-collapse">
      <h2 className="pt-12 text-2xl font-bold mb-4 text-center">Lista de Resumos</h2>
      <ul className="space-y-4">
        {summaries.map((summary) => (
          <li key={summary.id} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-2">{summary.title}</h3>
            <p className="text-md mb-2">{summary.subtitle}</p>
            <p className="text-sm text-gray-500">{summary.body}</p>
            <div className="flex mt-4">
              <button
                onClick={() => onEditSummary(summary.id)} // Chama a função onEditSummary passando o id do resumo como argumento
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => onDeleteSummary(summary.id)} // Chama a função onDeleteSummary passando o id do resumo como argumento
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

export default SummaryListComponent;
