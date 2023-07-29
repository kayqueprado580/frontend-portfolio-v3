import { ApolloClient, InMemoryCache } from '@apollo/client';

const apiUrl = process.env.API_URL

const client = new ApolloClient({
  // uri: 'http://localhost:3333/graphql',
  uri: `${apiUrl}/graphql`,
  cache: new InMemoryCache(),
});

export default client;