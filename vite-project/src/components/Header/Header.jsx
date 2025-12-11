import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'
function Header() {
  const [text, setText] = useState("")
  const navigete = useNavigate()

  const searchMeal = (e) => {
    if (e. keyCode == 13) {
      navigete(`/search/${text}`)
    }
  }
  return (
    <>
      <header className='header'>
<Link to ="/">
 <img className='logo' src='https://www.thecocktaildb.com/images/logo.png'/>
</Link>
<div className='button1'>
  <button className='home'>Home</button>
  <button className='api'>API</button>
  <input 
  value={text}
  onKeyDown={searchMeal}
  onCanPlay={(e) => setText(e. target.value)}
   type='text' className='search' placeholder='search'>
  </input>
</div>
      </header>
      <br/>
      <h1>{text}</h1>
      </>
  )
}

export default Header
