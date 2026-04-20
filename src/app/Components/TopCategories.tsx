"use client"
import { IoIosArrowForward } from "react-icons/io";
import '../styles/smartPhones.css'
import { useEffect, useState } from "react";
import Image from "next/image";
import { LiaRupeeSignSolid } from "react-icons/lia";

const TopCategories = () => {
    const [allCategory,setAllCategory]=useState([])
    console.log(allCategory)

    const getCategory=async()=>{
        try {
            let res= await fetch('https://dummyjson.com/products/categories')
            let category = await res.json()
            setAllCategory(category.slice(5,11))
        } catch (error) {
            console.log(error)  
        }
    }

    useEffect(()=>{
        getCategory()
    },[])
  return (
    <div className="smartphones-container px-10 mt-10">
        <div className="flex justify-between">
            <div><h2 className="headline">Shop From <span className="header-span">Top Categories</span></h2></div>
            <div className="flex items-center"><h4 className="text-sm">View All</h4><IoIosArrowForward /></div>

        </div>
            {/* product cards */}
            <div className="flex gap-10 product-card mt-5">
                {allCategory.map((item,index)=>(
                <div key={index}>
                    <div className="image-bg">

                        {/* there is no category images in Api --- */}
                     {/* <img width={200} src={item.url} alt="" /> */}
                     
                    </div>
                    <div className="text-center"><h5>{item.name}</h5></div>

                </div>
                ))}
            </div>
    </div>
  )
}

export default TopCategories