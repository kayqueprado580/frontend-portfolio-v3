import { useQuery } from '@apollo/client';
import GET_ALL_CONTACTS from '../../lib/query/contacts';


interface Contact {
	id: number
	linkedin: string
	linkedin_url: string
	github: string
	github_url: string
	locate: string
	phone: string
	email: string
}

const ContactsComponent = () => {
	const { loading, error, data } = useQuery(GET_ALL_CONTACTS);

	if (loading) return <p>Carregando...</p>;
	if (error) return <p>Erro ao carregar os dados</p>;

	const contacts = data.contacts;

	return (
		<section id="contact" className="mt-5 bg-contact">
			<div className="container justify-content-center bg-links contact mx-auto">
				<div className="flex flex-col items-center justify-center">
					{contacts.map((contact: Contact) => (
						<div key={contact.id} className="my-4 text-start">
							{contact.linkedin && (
								<div className="my-2">
									<a href={contact.linkedin_url} target="_blank" className="mr-2">
										<i className="fab fa-linkedin-in"></i> {contact.linkedin}
									</a>
								</div>
							)}
							{contact.github && (
								<div className="my-2">
									<a href={contact.github_url} target="_blank" className="mr-2">
										<i className="fab fa-github"></i> {contact.github}
									</a>
								</div>
							)}
							{contact.email && (
								<div className="my-2">
									<span className="mr-2">
										<i className="fas fa-envelope"></i> {contact.email}
									</span>
								</div>
							)}
							{contact.phone && (
								<div className="my-2">
									<span className="mr-2">
										<i className="fas fa-mobile-alt"></i> {contact.phone}
									</span>
								</div>
							)}
							{contact.locate && (
								<div className="my-2">
									<span>
										<i className="fas fa-globe-americas"></i> {contact.locate}
									</span>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ContactsComponent;