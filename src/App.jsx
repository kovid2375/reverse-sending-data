import React from 'react'
import { useState } from 'react'
import Navbar from './Navbar'


const App = () => {
  const [theme, setTheme] = useState('light')

  const changeTheme = (u)=>{
    setTheme(u)
  }

  return (
    <div>

      <h1>Theme is {theme}</h1>
      <Navbar changeTheme={changeTheme} />
      
    </div>
  )
}

export default App