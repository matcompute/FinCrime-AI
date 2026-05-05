import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import GraphPage from './pages/GraphPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GraphPage />} />
      </Routes>
    </Router>
  )
}

export default App
