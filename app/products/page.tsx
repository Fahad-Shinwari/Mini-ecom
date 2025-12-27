"use client"
import React, { useEffect, useState } from 'react'
import SingleProduct from '../components/SingleProduct'

interface products {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string,
    rating: {
        rate: number,
        count: number
    }
}

function page() {
    const [productList, setProductList] = useState<products[]>([])
    const [filteredProductList, setFilteredProductList] = useState<products[]>([])
    const [categoryList, setCategoryList] = useState<string[]>([])
    const [search, setSearch] = useState<string>("")
    const [category, setCategory] = useState<string>("")
    const [min, setMin] = useState<number>(0)
    const [max, setMax] = useState<number>(0)

 useEffect(() => {
    const fetchProducts = async() => {
        try {
            const response = await fetch("https://fakestoreapi.com/products")
            if(!response.ok) {
                console.log("Error fetching the list")
            }
            const data = await response.json()
            setProductList(data)
            console.log(data)
        } catch (error) {
            
        }
    }
    const fetchCategories = async() => {
        try {
            const response = await fetch("https://fakestoreapi.com/products/categories")
            if(!response.ok) {
                console.log("Error fetching the categories")
            }
            const data = await response.json()
            setCategoryList(data)
            console.log(data)
        } catch (error) {
            
        }
    }
   fetchProducts()
   fetchCategories()
 }, [])

const filteredCourses = () => {
    const clonedData = [...productList]
    const newData = clonedData.filter((product) => {
        return (
            (category === '' ||
                product.category === category) &&
            (search === '' ||
                product.title === search)
        );
    });

    setFilteredProductList(newData)
}

useEffect(() => {
    filteredCourses()
}, [category,search])

 
  return (
    <>
    <label>Search</label>
    <input type="text" name="search" onChange={(e)=>setSearch(e.target.value)} />
    <label>Category</label>
    <select
        value={category} // 3. Force the select's value to match state
        onChange={(e)=>setCategory(e.target.value)} // 4. Update state on change
      >
        {categoryList.map((c)=>(
            <option value={c} key={c}>{c}</option>
        ))}
      </select>
    <label>Min/Max</label>
    <input type="text" name="search" />
    <div className="grid grid-cols-4 gap-4">
    {filteredProductList.length > 0 ? filteredProductList.map(product=>(
        <SingleProduct key={product.id} product={product} />
    )) : productList.map(product=>(
        <SingleProduct key={product.id} product={product} />
    ))}
    </div>
    </>
  )
}

export default page