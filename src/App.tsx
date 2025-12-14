import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Users from './pages/Users'
import Products from './pages/Products'

function App() {

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route index element={<Users/>} />
        <Route path='/products' element={<Products/>} />
      </Routes>
    </div>
  )
}

export default App
