import { gql } from '@apollo/client';

const GET_ALL_CONTACTS = gql`
	query 
	{
		contacts(skip: 0, take: 10) {
			id
			linkedin
			linkedin_url
			github
			github_url
			locate
			phone
			email
		}
	}
`

export default GET_ALL_CONTACTS;