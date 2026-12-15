import React from 'react'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Accommodations from './components/Sections/Accommodations'

const App = () => {
  return (
    <div className='bg-verde-800 p-4'>
      <Header/>
      <Main/>
      <Accommodations/>
    </div>
  )
}

export default App
