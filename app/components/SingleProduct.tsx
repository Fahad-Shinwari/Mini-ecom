"use client"
import Image from 'next/image';
import React from 'react'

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
interface SingleProductProps {
    product: products; 
  }
  
  function SingleProduct({ product }: SingleProductProps) {
    console.log(product)
  return (
    <div>
       
            <Image width="150" height="100" src={product.image} />
            <h3>{product.title}</h3>
            <p>{product.price}</p>
    </div>
  )
}

export default SingleProduct