import { gql } from '@apollo/client';

const GET_ALL_KNOWLEDGES = gql`
	query 
	{
		knowledges(skip: 0, take: 10) {
			id
			title
			subtitle
			type
			description
			icon
		}
	}
`

export default GET_ALL_KNOWLEDGES;