import React from 'react'
import { flag } from '../../data/flag'
import { Link } from 'react-router-dom'
import "./Country.css"

const API = "https://www.themealdb.com/images/icons/flags/big/64/"

function Country() {
  return (
    <>
    <hr />
    <h1>Browse Country</h1>
    <div className="country-container">
      {
        flag.map((item)=> (
          <Link to={`/flag/${item.name}`} key={item.id}>
          <img src={`${API}/${item.img}.png`}/>
          </Link>
        ))
      }
    </div>
    </>
  )
}

export default Country