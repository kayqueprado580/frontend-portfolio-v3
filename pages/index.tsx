import type { NextPage } from 'next'
import SummaryComponent from './components/summaryComponent'
import Navbar from './components/navbarComponent'
import AboutComponent from './components/presentationComponent'
import KnowledgeComponent from './components/knowledgesComponent'
import ProjectsComponent from './components/projectsComponent'
import ContactsComponent from './components/contactComponent'
import Footer from './components/footerComponent'

const Home: NextPage = () => {
  return (
    <div>
      <Navbar />
      <SummaryComponent />
      <AboutComponent />
      <KnowledgeComponent />
      <ProjectsComponent />
      <ContactsComponent />
      <Footer />
    </div>
  )
}

export default Home