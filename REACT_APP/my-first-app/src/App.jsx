import { useState } from 'react'
import PasswordToggler from './assets/components/passwordToggler'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <PasswordToggler />
       
    </>
  )
}

export default App
