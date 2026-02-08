import React, { useEffect, useState } from 'react'

const DataFetch = () => {
    const [products,setProducts]=useState([])
    const [search,setSearch]=useState("")
//     function fetchProduct(){
//         const fetchData=fetch("https://dummyjson.com/products");
//         // console.log(fetchData)
//         fetchData.then((res)=>{
//             return res.json()
//         }).then((finalData)=>{
//             // console.log(result)
//             setProducts(finalData.products)

//         })
//     }
//     // fetchProduct()
// //run only once
//     useEffect(()=>{
// fetchProduct()
//     },[])

//API DATA HANDLING IN ASYNC FUNCTION 
useEffect(()=>{
    const fetchProductData=async()=>{
           const response=await fetch(`https://dummyjson.com/products/search?q=${search}`)
        //    console.log(response)
        const finalData=await response.json();
        // console.log(finalData)
        setProducts(finalData.products)
    }
    fetchProductData()
},[search])
    console.log(products)
  return (
    <div>
        <h1>DISPLAY PRODUCT DATAS</h1>
        <input type="text" placeholder='Search Product...' onChange={(e)=>{setSearch(e.target.value)}} />
        <div className="myProducts">
            {products.map((product,index)=>{
              return <div key={index} className='product'>
                      <img src={product.thumbnail}/>
                      <h2>{product.title}</h2>
                      <p>Price:{product.price}</p>
                      <p>Rating:{product.rating}</p>
                      <p>{product.description}</p>

              </div>
            })}
        </div>
    </div>
  )
}

export default DataFetch