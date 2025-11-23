import { useState } from 'react'
import './App.css'
import Description from './components/description'
import Calc from './components/calc'


function App() {

  return (
    <div className='min-w-1300px'>
      <Calc />
      <Description />

    </div>
  )
}

export default App
