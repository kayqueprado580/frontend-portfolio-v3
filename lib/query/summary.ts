import { gql } from '@apollo/client';

const GET_SUMMARY = gql`
	query 
	{
		summary(id: 9) 
		{
			id
			title
			subtitle
			body
		}
	}
`

export default GET_SUMMARY;