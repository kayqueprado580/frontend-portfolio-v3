import type { NextPage } from 'next'
import SummaryComponent from './components/summaryComponent'
import Navbar from './components/navbarComponent'
import AboutComponent from './components/presentationComponent'
import KnowledgeComponent from './components/knowledgesComponent'

const Home: NextPage = () => {
  return (
    <div>
      <Navbar />
      <SummaryComponent />
      <AboutComponent />
      <KnowledgeComponent />
    </div>
  )
}

export default Home