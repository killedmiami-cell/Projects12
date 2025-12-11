import React, { useEffect, useState } from 'react'
import Welcome from '../../components/Welcome/Welcome'
import appiClient from '../../axios/appiClient'
import ProductList from '../../components/ProductList/ProuductList'

function Home() {
  const [product, setProduct] = useState([])
  async function getProduct() {
    try {
       const res = await appiClient.get("/search.php?s=a")
       console.log(res)
       console.log(res.data)
       setProduct(res.data.drinks)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() =>{
    getProduct()
  }, [])
 
  return (
    <div>
      <Welcome/>
      <ProductList data={product}/>
    </div>
  )
}

export default Home