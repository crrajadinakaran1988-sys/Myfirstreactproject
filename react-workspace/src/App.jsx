import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './component/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Navbar />
    <Home />
    <div className='container'>
      <h1>Welcome to React workspace from App.jsx file in react</h1>
      </div>
      <Footer />
    </>
  )
}

export default App
