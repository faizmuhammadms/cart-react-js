import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {Button} from '@mui/material'

const ShoppingCart = () => {

  const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
const[cart,setCart]=useState([])

 const getProducts = async () => {

        try {
            setLoading(true)

            let apiResponse = await axios.get(
                'https://dummyjson.com/products/category/mens-shoes'
            )

            if (apiResponse.status === 200) {
                setProducts(apiResponse.data.products)
            }

        } catch (error) {
            console.log(error)
            alert('Product fetching failed')

        } finally {
            setLoading(false)
        }
    }

   useEffect(() => {
        getProducts()
    }, [])


const addToCart=(product)=>{
setCart([...cart,product])
}


  return (
    <div>
     <h1>Sneaker Store</h1>

            {loading && <p>Loading products...</p>}

       

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.title}</h3>
                    <p>₹{product.price}</p>
                    <img
                        src={product.thumbnail}
                        width="100"
                        
                    />
                    <Button onClick={() => addToCart(product)} >addtoCart</Button>
                </div>
            ))}

            <h2>My Cart</h2>

{cart.map((item) => (
    <div key={item.id}>
        <h3>{item.title}</h3>
        <p>₹{item.price}</p>
    </div>
))}

    </div>
  )
}

export default ShoppingCart