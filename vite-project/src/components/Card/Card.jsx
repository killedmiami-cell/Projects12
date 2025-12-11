import React from 'react'
import { Link } from 'react-router-dom'

function Card({cocktail}) {
  return (
    <div className='card'>
      <Link to={`/cocktail/${cocktail.idDrink}`}>
        <img src={cocktail.strDrinkThumb} />
        <h2>{cocktail.strDrink}</h2>
        
      </Link>
    </div>
  )
}

export default Card