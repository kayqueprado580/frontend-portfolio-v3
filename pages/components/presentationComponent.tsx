import { useQuery } from '@apollo/client'
import GET_PRESENTATION from '../../lib/query/presentation'
import GET_SUMMARY from '../../lib/query/summary'


const AboutComponent = () => {

	// const { loading, error, data } = useQuery(GET_PRESENTATION)

	// if (loading) return <p>Carregando...</p>
	// if (error) return <p>Erro ao carregar os dados</p>

	// const get_summary = useQuery(GET_SUMMARY)

	const { loading, error, data } = useQuery(GET_PRESENTATION)
  const { loading: summaryLoading, error: summaryError, data: summaryData } = useQuery(GET_SUMMARY)

  if (loading || summaryLoading) return <p>Carregando...</p>
  if (error || summaryError) return <p>Erro ao carregar os dados</p>

		return (
		<section id="about" className="mt-5 mb-5">
			<div className="container">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
					<div className="col-md-12 lg:col-start-1 lg:col-end-2 disabled-about">
						<img src="/img/about.png" className="w-40 h-auto rounded mx-auto lg:w-80 lg:mr-10" alt="foto perfil" />
					</div>

					<div className="col-md-12">
						<div className="text-center lg:text-left pt-5">
							<h2 className="h2 title-section pb-2">{data.presentation.title}</h2>
							<p className="subtitle-section pb-4">{data.presentation.subtitle}</p>
						</div>
						<div className="pb-12 text-resume">
							<small>{data.presentation.body}</small>
							<p className="mt-2"><small>{summaryData.summary.body}</small></p>
						</div>
						<hr className="mb-5" />
					</div>
				</div>
			</div>
		</section>
	)
}

export default AboutComponent