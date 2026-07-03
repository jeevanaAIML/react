import { useState } from 'react'
import Header from './components/header'
import Body from './components/body'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Body />
    </>
  )
}

export default App
