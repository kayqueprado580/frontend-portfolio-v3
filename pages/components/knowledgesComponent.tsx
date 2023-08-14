
import { useQuery } from '@apollo/client';
import GET_KNOWLEDGES from '../../lib/query/knowledges'
import LoadingComponent from './loadingComponent';

interface Knowledge {
	id: number;
	title: string;
	subtitle: string;
	type: string;
	description: string;
	icon: any;
}

const KnowledgeComponent = () => {
	const { loading, error, data } = useQuery(GET_KNOWLEDGES);

	if (loading) return <p>Carregando...</p>;
	if (loading) {
		return (
			<section id="skills" className="mt-10 mb-10">
				<div className="row text-center mb-4 mt-10">
					<h2 className="title-section mx-auto">Conhecimentos</h2>
				</div>

				<div className="container mx-auto">
					<div className="grid gap-1 md:grid-cols-3 justify-center">
						<p>Carregando...</p>
						<LoadingComponent />
					</div>
				</div>
			</section >
		)
	}
	if (error) return <p>Erro ao carregar os dados</p>;

	const chunkSize = 3;

	// Divide o array em grupos de tamanho 3
	const chunks = [];
	for (let i = 0; i < data.knowledges.length; i += chunkSize) {
		chunks.push(data.knowledges.slice(i, i + chunkSize));
	}

	return (

		<section id="skills" className="mt-10 mb-10">
			<div className="row text-center mb-4 mt-10">
				<h2 className="title-section mx-auto">Conhecimentos</h2>
			</div>

			<div className="container mx-auto">
				<div className="grid gap-1 md:grid-cols-3 justify-center">
					{chunks.map((chunk, index) => (
						<div key={index} className="grid grid-cols-1 gap-1">
							{chunk.map((knowledge: Knowledge) => (
								<div key={knowledge.id} className="p-2 bd-highlight card-item my-2">
									<div className="card card-text">
										<div className="text-center">
											<i className={knowledge.icon}></i>
											<p>{knowledge.title}</p>
										</div>
									</div>
								</div>
							))}
						</div>
					))}
				</div>
			</div>

		</section>

	);
};

export default KnowledgeComponent;
