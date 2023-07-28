import { gql } from '@apollo/client';

const GET_ALL_SUMMARIES = gql`
query {
    summaries(skip: 0, take: 5) {
      id
		  title
		  subtitle
		  body
    }
  }
`

export default GET_ALL_SUMMARIES;