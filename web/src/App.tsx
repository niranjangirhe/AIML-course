import { Route, Routes } from 'react-router-dom'
import SiteHeader from './components/SiteHeader'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import ModulePage from './pages/ModulePage'
import TopicPage from './pages/TopicPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollManager />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modules/:moduleId" element={<ModulePage />} />
        <Route path="/modules/:moduleId/:topicId" element={<TopicPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
