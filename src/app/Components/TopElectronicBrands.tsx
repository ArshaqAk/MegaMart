"use client"
import { IoIosArrowForward } from "react-icons/io";
import '../styles/smartPhones.css'
import { useEffect, useState } from "react";
import Image from "next/image";
import { LiaRupeeSignSolid } from "react-icons/lia";

const TopElectronicBrands = () => {
    // const [allCategory,setAllCategory]=useState([])
    // console.log(allCategory)

    // const getCategory=async()=>{
    //     try {
    //         let res= await fetch('https://dummyjson.com/products/categories')
    //         let category = await res.json()
    //         setAllCategory(category.slice(5,11))
    //     } catch (error) {
    //         console.log(error)  
    //     }
    // }

    // useEffect(()=>{
    //     getCategory()
    // },[])
  return (
    <div className="smartphones-container px-10 mt-10">
        <div className="flex justify-between">
            <div><h2 className="headline">Top  <span className="header-span">Electronics Brands</span></h2></div>
            <div className="flex items-center"><h4 className="text-sm">View All</h4><IoIosArrowForward /></div>

        </div>
            {/* product cards */}
    
    </div>
  )
}

export default TopElectronicBrands