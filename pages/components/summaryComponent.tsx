import { useQuery } from '@apollo/client'
import GET_SUMMARY from '../../lib/query/summary'
import NavbarSummary from './navbarSummaryComponent';

const SummaryComponent = () => {
	const { loading, error, data } = useQuery(GET_SUMMARY)

	if (loading) return <p>Carregando...</p>
	if (error) return <p>Erro ao carregar os dados</p>

	return (
		<div className="bg-header-img ">
			<div className="flex flex-col items-center justify-center h-screen">
				<img src="/img/logo.png" alt="logo" width="300" height="300" className="img-logo mb-4" />
				<h1 className="text-3xl font-bold title-page">{data.summary.title}</h1>
				<small className="text-2xl subtitle-page">{data.summary.subtitle}</small>
				<NavbarSummary />
			</div>
		</div>
	);
};

export default SummaryComponent