import { useQuery } from '@apollo/client'
import GET_ALL_SUMMARIES from '../../lib/query/summaries'
import NavbarSummary from './navbarSummaryComponent';
import Image from 'next/image'

interface Summary {
	id: number
	title: string
	subtitle: string
	body: string
}


const SummaryComponent = () => {
	const { loading, error, data } = useQuery(GET_ALL_SUMMARIES)

	if (loading) {
		// return <p>Carregando...</p>
		return (
			<div className="bg-header-img ">
				<div className="flex flex-col items-center justify-center h-screen">
					<Image src="/img/logo.png" alt="logo" width="300" height="300" className="img-logo mb-4" />
					<div>
						<h1 className="text-3xl font-bold title-page">Carregando...</h1>
						<NavbarSummary />
					</div>
				</div>
			</div>
		);
	}
	if (error) return <p>Erro ao carregar os dados</p>

	const summaries = data.summaries
	return (
		<div className="bg-header-img ">
			<div className="flex flex-col items-center justify-center h-screen">
				<Image src="/img/logo.png" alt="logo" width="300" height="300" className="img-logo mb-4" />

				{summaries.map((summary: Summary) => (
					<div key={summary.id}>

						{summary.title && (
							<h1 className="text-3xl font-bold title-page">{summary.title}</h1>
						)}
						{summary.subtitle && (
							<small className="text-2xl subtitle-page">{summary.subtitle}</small>
						)}
						<NavbarSummary />
					</div>
				))}
			</div>
		</div>
	);
};

export default SummaryComponent