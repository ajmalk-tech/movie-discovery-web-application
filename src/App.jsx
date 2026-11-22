import Favorite from './pages/Favorite'
import Home from "./pages/Home"
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import './css/App.css'
import { MovieProvider } from './context/MovieContext'


function App() {

  return (
    <MovieProvider>
      <NavBar/>
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/fav' element={<Favorite/>}></Route>
        </Routes>
      </main>
    </MovieProvider>
    
  )
}


export default App
