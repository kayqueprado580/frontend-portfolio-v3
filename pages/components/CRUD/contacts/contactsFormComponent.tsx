import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface ContactFormProps {
	isEditing: boolean; // Prop para indicar se estamos editando ou criando um conhecimentos
	selectedContactId?: number | null; // Opcional, usado apenas quando estamos editando
	onCloseModal: () => void; // Função para fechar o modal
	isModalOpen: boolean; // Estado para controlar a exibição do modal
}

const apiUrl = process.env.API_URL;

const ContactFormComponent: React.FC<ContactFormProps> = ({
	isEditing,
	selectedContactId,
	onCloseModal,
	isModalOpen,
}) => {

	const [linkedin, setLkdin] = useState('');
	const [linkedin_url, setLkdin_url] = useState('');
	const [github, setGithub] = useState('');
	const [github_url, setGithub_url] = useState('');
	const [locate, setLocate] = useState('');
	const [phone, setPhone] = useState('');
	const [email, setEmail] = useState('');


	const modalTitle = isEditing ? 'Editar' : 'Criar Novo';
	const buttonTitle = isEditing ? 'Editar' : 'Criar';

	useEffect(() => {

		if (isEditing && selectedContactId) {
			const fetchContact = async () => {
				try {
					const token = sessionStorage.getItem('accessToken');
					if (!token) {
						console.log('Token inválido. Faça o login para acessar a API.');
						return;
					}

					const response = await axios.get(`${apiUrl}/v1/contacts/${selectedContactId}`, {
						headers: {
							Authorization: `Bearer ${token}`,
						},
					});

					const { linkedin, linkedin_url, github, github_url, locate, phone, email } = response.data;
					setLkdin(linkedin);
					setLkdin_url(linkedin_url);
					setGithub(github);
					setGithub_url(github_url);
					setLocate(locate);
					setPhone(phone);
					setEmail(email);
				} catch (error) {
					console.error('Erro ao obter conhecimentos:', error);
				}
			};

			fetchContact();
		}
	}, [isEditing, selectedContactId]);

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();
		const token = sessionStorage.getItem('accessToken');
		if (!token) {
			console.log('Token inválido. Faça o login para acessar a API.');
			return;
		}

		try {
			if (isEditing && selectedContactId) {
				// Se estamos editando, fazemos uma requisição PUT para atualizar o conhecimentos existente
				await axios.patch(
					`${apiUrl}/v1/contacts/${selectedContactId}`,
					{
						linkedin,
						linkedin_url,
						github,
						github_url,
						locate,
						phone,
						email,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				handleCloseModal();
				console.log('editado com sucesso.');

			} else {
				// Se estamos criando um novo conhecimentos, fazemos uma requisição POST
				await axios.post(
					`${apiUrl}/v1/contacts`,
					{
						linkedin,
						linkedin_url,
						github,
						github_url,
						locate,
						phone,
						email,
					},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				handleCloseModal();
				console.log('criado com sucesso.');

			}

			// Fechamos o modal após o submit do formulário
			onCloseModal();
		} catch (error) {
			console.error('Erro ao salvar:', error);
		}
	};

	const handleCloseModal = () => {
		// Chamamos a função onCloseModal para fechar o modal
		onCloseModal();
		setTimeout(() => {
			window.location.href = '/manager/contacts';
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
							<label htmlFor="linkedin" className="block mb-2 font-medium text-gray-900">
								Linkedin:
							</label>
							<input
								type="text"
								id="linkedin"
								value={linkedin}
								onChange={(e) => setLkdin(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>
						<div className="mb-4">
							<label htmlFor="linkedin_url" className="block mb-2 font-medium text-gray-900">
								Linkedin URL:
							</label>
							<input
								type="text"
								id="linkedin_url"
								value={linkedin_url}
								onChange={(e) => setLkdin_url(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>
						<div className="mb-4">
							<label htmlFor="github" className="block mb-2 font-medium text-gray-900">
								Tipo:
							</label>
							<input
								type="text"
								id="github"
								value={github}
								onChange={(e) => setGithub(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="github_url" className="block mb-2 font-medium text-gray-900">
								Descrição:
							</label>
							<input
								type="text"
								id="github_url"
								value={github_url}
								onChange={(e) => setGithub_url(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="locate" className="block mb-2 font-medium text-gray-900">
								Localização:
							</label>
							<input
								type="text"
								id="locate"
								value={locate}
								onChange={(e) => setLocate(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="phone" className="block mb-2 font-medium text-gray-900">
								Telefone:
							</label>
							<input
								type="text"
								id="phone"
								value={phone}
								onChange={(e) => setPhone(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="email" className="block mb-2 font-medium text-gray-900">
								Email:
							</label>
							<input
								type="text"
								id="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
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

export default ContactFormComponent;
