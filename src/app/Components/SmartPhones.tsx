"use client"
import { IoIosArrowForward } from "react-icons/io";
import '../styles/smartPhones.css'
import { useEffect, useState } from "react";
import Image from "next/image";
import { LiaRupeeSignSolid } from "react-icons/lia";

const SmartPhones = () => {
    const [allProduct,setAllProduct]=useState([])
    console.log(allProduct)
    const getphones=async()=>{
        try {
            let res= await fetch('https://dummyjson.com/products/category/smartphones')
            let product = await res.json()
            setAllProduct(product.products.slice(5,11))
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        getphones()
    },[])
  return (
    <div className="smartphones-container px-10 mt-15">
        <div className="flex justify-between">
            <div><h2 className="headline">Grab the best deal on <span className="header-span">Smartphones</span></h2></div>
            <div className="flex items-center"><h4 className="text-sm">View All</h4><IoIosArrowForward /></div>

        </div>
            {/* product cards */}
            <div className="flex gap-10 product-card mt-5">
                {allProduct.map((item,index)=>(
                <div key={index}>
                    <div className="image-bg">
                     <img width={200} src={item.images[2]} alt="" />
                    </div>
                    <div className="text-center"><h5>{item.title}</h5></div>
                    <div className=" flex items-center justify-center"><LiaRupeeSignSolid /><h5>{item.price}</h5></div>
                    <div className="mt-2 flex justify-center">
                        <h5 className="flex items-center text-green-700">Save - <LiaRupeeSignSolid />3500</h5>
                    </div>
                </div>
                ))}
            </div>
    </div>
  )
}

export default SmartPhones