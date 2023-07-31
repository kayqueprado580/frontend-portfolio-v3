import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import html2canvas from 'html2canvas';

interface ProjectFormProps {
	isEditing: boolean;
	selectedProjectId?: number | null;
	onCloseModal: () => void;
	isModalOpen: boolean;
}

const apiUrl = process.env.API_URL;

const ProjectFormComponent: React.FC<ProjectFormProps> = ({
	isEditing,
	selectedProjectId,
	onCloseModal,
	isModalOpen,
}) => {

	const [title, setTitle] = useState('');
	const [subtitle, setSubtitle] = useState('');
	const [description, setDescription] = useState('');
	const [url, setUrl] = useState('');
	// const [image, setImage] = useState('');
	// const [screenshot, setScreenshot] = useState<string | null>(null);
	// const [image, setImage] = useState<string | null>(null);
	const [image, setImage] = useState<string>('');


	const modalTitle = isEditing ? 'Editar' : 'Criar Novo';
	const buttonTitle = isEditing ? 'Editar' : 'Criar';

	useEffect(() => {

		if (isEditing && selectedProjectId) {
			const fetchProject = async () => {
				try {
					const token = sessionStorage.getItem('accessToken');
					if (!token) {
						console.log('Token inválido. Faça o login para acessar a API.');
						return;
					}

					const response = await axios.get(`${apiUrl}/v1/projects/${selectedProjectId}`, {
						headers: {
							Authorization: `Bearer ${token}`,
						},
					});

					const { title, subtitle, description, url, image } = response.data;
					setTitle(title);
					setSubtitle(subtitle);
					setDescription(description);
					setUrl(url);
					setImage(image);
				} catch (error) {
					console.error('Erro ao obter conhecimentos:', error);
				}
			};

			fetchProject();
		}
	}, [isEditing, selectedProjectId]);

	const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
		if (event.target.files && event.target.files[0]) {
			const selectedImage = event.target.files[0]
			const base64Image = await convertToBase64(selectedImage)
			setImage(base64Image)
		}
	}

	const convertToBase64 = (file: File): Promise<string> => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader()
			reader.readAsDataURL(file)
			reader.onload = () => resolve(reader.result as string)
			reader.onerror = (error) => reject(error)
		})
	}

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();
		const token = sessionStorage.getItem('accessToken');
		if (!token) {
			console.log('Token inválido. Faça o login para acessar a API.');
			return;
		}

		try {
			let imageData = image

			// Se estamos editando e o estado image está vazio, usamos a imagem atual recuperada da API
			if (isEditing && selectedProjectId && !imageData) {
				const response = await axios.get(`${apiUrl}/v1/projects/${selectedProjectId}`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});

				const { image: currentImage } = response.data;
				imageData = currentImage;
			}

			if (isEditing && selectedProjectId) {
				await axios.patch(
					`${apiUrl}/v1/projects/${selectedProjectId}`,
					{
						title,
						subtitle,
						description,
						url,
						image: imageData,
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
				await axios.post(
					`${apiUrl}/v1/projects`,
					{
						title,
						subtitle,
						description,
						url,
						image: imageData,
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

			onCloseModal();
		} catch (error) {
			console.error('Erro ao salvar:', error);
		}
	};

	const handleCloseModal = () => {
		onCloseModal();
		setTimeout(() => {
			window.location.href = '/manager/projects';
		}, 0);
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.keyCode === 27 || event.key === 'Escape') {
			handleCloseModal();
		}
	};

	return (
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
								Titulo:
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
								Subtitulo:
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
							<label htmlFor="url" className="block mb-2 font-medium text-gray-900">
								Descrição:
							</label>
							<input
								type="text"
								id="url"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								className="w-full border border-gray-300 rounded-md px-3 py-2"
							/>
						</div>

						<div className="mb-4">
							<label htmlFor="image" className="block mb-2 font-medium text-gray-900">
								Imagem Atual:
							</label>
							{image && <img src={image} alt="Imagem Atual" className="w-40 h-40 object-contain border border-gray-300 rounded-md" />}
						</div>

						<div className="mb-4">
							<label htmlFor="image" className="block mb-2 font-medium text-gray-900">
								Imagem:
							</label>
							<input
								type="file"
								id="image"
								accept="image/*"
								onChange={handleImageChange}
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

export default ProjectFormComponent;
