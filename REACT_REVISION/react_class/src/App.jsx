
import { useState } from 'react'
import Counter from './components/counter/counter'
import { useRef } from 'react';

function App() {

  const [text , setText] = useState("Masai");
  const inputRef = useRef()

  return (
    <>
    <Counter/>
    </>
  )
}

export default App
