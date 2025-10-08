import React, { useEffect, useState } from 'react'
import "./../Styles/Products.css"


const Products = () => {

    const [products, setProducts] = useState([])
    const [favourite,setfavourite] = useState([])

    const getProducts = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json()
        setProducts(data)
    }
    useEffect((

    ) => { getProducts() },[])

    const handlefavourite =(product) =>{
        setfavourite([...favourite,product])

    }

    console.log(handlefavourite)
    return (
        <>
            <h2>Products</h2>
            <div className="main-div">
            {products.map((product, id) =>
                <div className="wrapper" key={product.id}>
                    <div className="product-img">
                        <img src={product.image} height={420} width={327} />
                    </div>
                    <div className="product-info">
                        <div className="product-text">
                            <h1>{product.title}</h1>
                            <p><span className='price'>{product.price}</span>$</p>
                             <p><span className='rate'>{product.rating?.rate}</span>$</p>
                            {/* <h2>by studio and friends</h2> */}
                            {/* <p>Harvest Vases are a reinterpretation<br /> of peeled fruits and vegetables as<br /> functional objects. The surfaces<br /> appear to be sliced and pulled aside,<br /> allowing room for growth. </p> */}
                        </div>
                        <div className="product-price-btn">

                            <button type="button" onClick={()=>handlefavourite(product)}>Add to favourite</button>
                        </div>
                    </div>
                </div>


            )}
            </div>


            <h2>Favourite products</h2>
<div className="main-div">
              {favourite.map((product, id) =>
                <div className="wrapper" key={product.id}>
                    <div className="product-img">
                        <img src={product.image} height={420} width={327} />
                    </div>
                    <div className="product-info">
                        <div className="product-text">
                            <h1>{product.title}</h1>
                            <p><span>{product.price}</span>$</p>
                             <p><span>{product.rating?.rate}</span>$</p>
                            {/* <h2>by studio and friends</h2> */}
                            {/* <p>Harvest Vases are a reinterpretation<br /> of peeled fruits and vegetables as<br /> functional objects. The surfaces<br /> appear to be sliced and pulled aside,<br /> allowing room for growth. </p> */}
                        </div>
                       
                    </div>
                </div>


            )}
            


            </div>

            
        
        

        </>
    )
}

export default Products