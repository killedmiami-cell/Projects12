import React, { useState } from 'react'
import "./Welcome.css"
import { useNavigate } from 'react-router-dom'





function Welcome() {

     const [text, setText] = useState("")
  const navigate = useNavigate()

  const searchMeal = (e) => {
    if (e.keyCode == 13) {
      navigate(`/search/${text}`)
    }
  }

  return (
    <div>
             <div className="textt">
            <img className='svg' src="https://www.thecocktaildb.com/images/cocktail_left.png" alt="" />
            <h1>Welcome to TheCocktailDB</h1>
            "An open, crowd-sourced database of drinks and cocktails from around the world."
            <br />
            <p>We also offer a free cocktail API for anyone wanting to use it.</p>
            <br/>
            <button className='free-api'>Free API</button>
            <button className='go-premium'>Go Premium</button>
            <br />
            <p>Click above to upgrade the free Cocktail API to premium for $10 lifetime one-off
            Currently 248 supporters.</p>
            <img className='svg1' src="https://www.thecocktaildb.com/images/cocktail_left.png" alt="" />
            <hr />
            <input value={text} onKeyDown={searchMeal} onChange={(e) => setText(e.target.value)} type="text" className="search" placeholder='Search'/>
            <h4>Total Drinks: 636 Total Ingredients: 489 Drink Images: 636(93cc)</h4>
          </div>
        <hr />
    </div>
  )
}

export default Welcome