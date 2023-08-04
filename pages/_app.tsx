import '../styles/globals.css'
import type { AppProps } from 'next/app'
import '../styles/tailwind.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

import { useEffect } from 'react';
import { useRouter } from 'next/router';

import { ApolloProvider } from '@apollo/client';
import client from '../lib/apolloClient';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    document.title = 'Kayque Prado';

    const handleRouteChange = (url : any) => {
      document.title = 'Kayque Prado';
    };
    router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, []);

  return (
    <ApolloProvider client={client}>
      <Component {...pageProps} />
    </ApolloProvider>
  )
}

export default MyApp
