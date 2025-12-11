import React from 'react'
import Card from "../Card/Card"
import "./ProductList.css"

function ProductList({data}) {
  return (
    <div className='cocktail'>
        <h1></h1>
        <div className="product-list">
            {
                data.map((item)=> (
                    <Card key={item.idDrink} cocktail={item}/>
                ))
            }
        </div>
    </div>
  )
}

export default ProductList