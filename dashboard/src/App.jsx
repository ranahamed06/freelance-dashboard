import { Overview } from './pages/Overview'
import { Routes, Route } from 'react-router';
import './App.css'
import { Projects } from './pages/Projects';

function App() {

  return (
    <Routes>
      <Route path = "/" element={<Overview />}></Route>
      <Route path="/projects" element={<Projects />}></Route>
    </Routes>
  )
}

export default App
