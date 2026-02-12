import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Form from './components/Form'
import Login from './components/Login'
import Home from './components/Home'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/form" />} />
          <Route path="/form" element={<Form />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App