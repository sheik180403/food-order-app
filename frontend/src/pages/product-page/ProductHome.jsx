import InnerNav from '../../components/InnerNav'
import ProductStats from '../../features/product-feat/ProductStats'
import React from 'react'

function ProductHome() {
  return (
    <div>
      <InnerNav 
      title={"Product Management"} 
      description={"Manage your bakery products, track inventory, and organize your catalog efficiently."}/>
       <ProductStats/>
       
    </div>
  )
}

export default ProductHome
