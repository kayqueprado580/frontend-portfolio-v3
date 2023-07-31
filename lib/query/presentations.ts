import { gql } from '@apollo/client';

const GET_PRESENTATIONS = gql`
	query 
	{
		presentations(skip: 0, take: 1) 
		{
			id
			title
			subtitle
			body
		}
	}
`

export default GET_PRESENTATIONS;