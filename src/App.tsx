import React from 'react'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Accommodations from './components/Sections/Accommodations'
import Events from './components/Sections/Events'
import Experiences from './components/Sections/Experiences'

const App = () => {
  return (
    <div className='bg-verde-800'>
      <Header/>
      <Main/>
      <Accommodations/>
      <Events/>
      <Experiences/>
    </div>
  )
}

export default App
