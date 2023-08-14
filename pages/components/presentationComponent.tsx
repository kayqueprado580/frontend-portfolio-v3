import { useQuery } from '@apollo/client'
import GET_PRESENTATIONS from '../../lib/query/presentations'
import GET_SUMMARY from '../../lib/query/summary'
import GET_ALL_SUMMARIES from '../../lib/query/summaries'
import Image from 'next/image'


interface Presentation {
	id: number
	title: string
	subtitle: string
	body: string
}

const AboutComponent = () => {

	const { loading, error, data } = useQuery(GET_PRESENTATIONS)
	const { loading: summaryLoading, error: summaryError, data: summaryData } = useQuery(GET_ALL_SUMMARIES)

	if (loading || summaryLoading) {
		return (
			<section id="about" className="mt-5 mb-5">
				<div className="container">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
						<div className="col-md-12 lg:col-start-1 lg:col-end-2 disabled-about">
							<Image src="/img/about.png" className="w-40 h-auto rounded mx-auto lg:w-80 lg:mr-10" alt="foto perfil" />
						</div>

						<div className="col-md-12">
							<div className="text-center lg:text-left pt-5">
								<p className="subtitle-section pb-4">Carregando...</p>
							</div>
							<hr className="mb-5" />
						</div>
					</div>
				</div>
			</section>
		)
	}
	// return <p>Carregando...</p>
	if (error || summaryError) return <p>Erro ao carregar os dados</p>

	const presentations = data.presentations;

	return (
		<section id="about" className="mt-10 mb-10">
			<div className="container">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
					<div className="col-md-12 lg:col-start-1 lg:col-end-2 disabled-about">
						<Image src="/img/about.png" className="w-40 h-auto rounded mx-auto lg:w-80 lg:mr-10" alt="foto perfil" />
					</div>

					{presentations.map((presentation: Presentation) => (
						<div key={presentation.id} className="col-md-12">
							<div className="text-center lg:text-left pt-5">
								{presentation.title && (<h2 className="h2 title-section pb-2">{presentation.title}</h2>)}
								{presentation.subtitle && (<p className="subtitle-section pb-4">{presentation.subtitle}</p>)}
							</div>
							<div className="pb-12 text-resume">
								{presentation.body && (
									<small>{presentation.body}</small>)}
								{summaryData.summaries[0].body && (
									<p className="mt-2"><small>{summaryData.summaries[0].body}</small></p>)}
							</div>
							<hr className="mb-5" />
						</div>
					))}

				</div>
			</div>
		</section>
	)
}

export default AboutComponent