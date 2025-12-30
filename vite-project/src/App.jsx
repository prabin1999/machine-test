import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Mytaskk from './Components/Mytask/Mytaskk'
import Sidebar from './Components/Sidebar/Sidebar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Mytaskk/>
  <Sidebar/>
    </>
  )
}

export default App
