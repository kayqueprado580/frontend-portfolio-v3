import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface KnowledgeFormProps {
	isEditing: boolean; // Prop para indicar se estamos editando ou criando um conhecimentos
	selectedKnowledgeId?: number | null; // Opcional, usado apenas quando estamos editando
	onCloseModal: () => void; // Função para fechar o modal
	isModalOpen: boolean; // Estado para controlar a exibição do modal
}

const apiUrl = process.env.API_URL;

const KnowledgeFormComponent: React.FC<KnowledgeFormProps> = ({
	isEditing,
	selectedKnowledgeId,
	onCloseModal,
	isModalOpen,
}) => {

	const [title, setTitle] = useState('');
	const [subtitle, setSubtitle] = useState('');
	const [type, setType] = useState('');
	const [description, setDescription] = useState('');
	const [icon, setIcon] = useState('');

	const modalTitle = isEditing ? 'Editar Conhecimento' : 'Criar Novo Conhecimento';
	const buttonTitle = isEditing ? 'Editar' : 'Criar';

	useEffect(() => {

		// Se estamos editando um conhecimentos existente, fazemos uma requisição para obter os dados do conhecimentos
		if (isEditing && selectedKnowledgeId) {
			const fetchKnowledge = async () => {
				try {
					const token = sessionStorage.getItem('accessToken');
					if (!token) {
						console.log('Token inválido. Faça o login para acessar a API.');
						return;
					}

					const response = await axios.get(`${apiUrl}/v1/knowledges/${selectedKnowledgeId}`, {
						headers: {
							Authorization: `Bearer ${token}`,
						},
					});

					const { title, subtitle, type, description, icon } = response.data;
					setTitle(title);
					setSubtitle(subtitle);
					setType(type);
					setDescription(description);
					setIcon(icon);
				} catch (error) {
					console.error('Erro ao obter conhecimentos:', error);
				}
			};

			fetchKnowledge();
		}
	}, [isEditing, selectedKnowledgeId]);

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();
		const token = sessionStorage.getItem('accessToken');
		if (!token) {
			console.log('Token inválido. Faça o login para acessar a API.');
			return;
		}

		try {
			if (isEditing && selectedKnowledgeId) {
				// Se estamos editando, fazemos uma requisição PUT para atualizar o conhecimentos existente
				await axios.patch(
					`${apiUrl}/v1/knowledges/${selectedKnowledgeId}`,
					{
						title,
						subtitle,
						type,
						description,
						icon,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				handleCloseModal();
				console.log('Conhecimento editado com sucesso.');

			} else {
				// Se estamos criando um novo conhecimentos, fazemos uma requisição POST
				await axios.post(
					`${apiUrl}/v1/knowledges`,
					{
						title,
						subtitle,
						type,
						description,
						icon,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				handleCloseModal();
				console.log('Conhecimento criado com sucesso.');

			}

			// Fechamos o modal após o submit do formulário
			onCloseModal();
		} catch (error) {
			console.error('Erro ao salvar conhecimentos:', error);
		}
	};

	const handleCloseModal = () => {
		// Chamamos a função onCloseModal para fechar o modal
		onCloseModal();
		setTimeout(() => {
			window.location.href = '/manager/knowledges';
		}, 0);
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		// Verificamos se a tecla pressionada é "Esc" (código 27) e fechamos o modal
		if (event.keyCode === 27 || event.key === 'Escape') {
			handleCloseModal();
		}
	};

	return (
		// Renderiza a modal somente se isModalOpen for true
		isModalOpen && (
			<div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
				<div className="bg-white p-8 rounded-lg shadow-lg" onKeyDown={handleKeyDown} tabIndex={-1}>
					<button
						className="text-gray-500 hover:text-gray-600"
						onClick={handleCloseModal}
					>
						X
					</button>
					<h2 className="text-2xl font-bold mb-4 text-center">{modalTitle}</h2>
					<form onSubmit={handleSubmit}>
						<div className="mb-4">
							<label htmlFor="title" className="block mb-2 font-medium text-gray-900">
								Título:
							</label>
							<input
								type="text"
								id="title"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>
						<div className="mb-4">
							<label htmlFor="subtitle" className="block mb-2 font-medium text-gray-900">
								Subtítulo:
							</label>
							<input
								type="text"
								id="subtitle"
								value={subtitle}
								onChange={(e) => setSubtitle(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>
						<div className="mb-4">
							<label htmlFor="type" className="block mb-2 font-medium text-gray-900">
								Tipo:
							</label>
							<input
								type="text"
								id="type"
								value={type}
								onChange={(e) => setType(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="description" className="block mb-2 font-medium text-gray-900">
								Descrição:
							</label>
							<input
								type="text"
								id="description"
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="icon" className="block mb-2 font-medium text-gray-900">
								icone:
							</label>
							<input
								type="text"
								id="icon"
								value={icon}
								onChange={(e) => setIcon(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="text-center">
							<button
								type="submit"
								className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
							>
								{buttonTitle}
							</button>
						</div>
					</form>
				</div>
			</div>
		)
	);
};

export default KnowledgeFormComponent;
