import { gql } from '@apollo/client';

const GET_PRESENTATION = gql`
	query 
	{
		presentation(id: 8) 
		{
			id
			title
			subtitle
			body
    }
	}
`

export default GET_PRESENTATION;