import { gql } from '@apollo/client';

const GET_ALL_PROJECTS = gql`
	query 
	{
		projects(skip: 0, take: 10) {
			id
			title
			subtitle
			description
			url
			image
		}
	}
`

export default GET_ALL_PROJECTS;