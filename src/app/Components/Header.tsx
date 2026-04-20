import '../styles/header.css'
import { CiLocationOn } from "react-icons/ci";
import { CiDeliveryTruck } from "react-icons/ci";
import { TbCirclePercentage } from "react-icons/tb";
import { BiMenuAltLeft } from "react-icons/bi";
import { CiUser } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

export default function Header(){
    return(
        <div className="header-container">
           <div className="badge p-2 flex justify-between lg:px-10">
            <div><h4>Welcome to worldwide Megamart</h4></div>
            <div className="flex gap-5">
                <div className="flex items-center">
                    <CiLocationOn className='icon' />
                    <h5>Deliver to 423651</h5>
                    
                </div>
                <div className="flex items-center">
                     <CiDeliveryTruck className='icon' />
                     <h5>Track your order</h5>

                </div>
                <div className="flex items-center">
                <TbCirclePercentage className='icon' />

                    <h5>All Offers</h5>

                </div>
            </div>
           </div>
           {/* main header */}
           <div className='main flex justify-between px-10 gap-20'>
                <div className='flex items-center gap-2'>
                    <BiMenuAltLeft size={30} />
                    <h2>MegaMart</h2>
                </div>

                <div className='flex gap-5'>
                    <div className='flex items-center gap-1'>
                        <input placeholder='Search essentilas, groceries and more...' type="text" />
                    </div>
                    <div className='flex items-center gap-1'>
                        <CiUser />
                        <h5>Sign Up/Sign In</h5>
                    </div>
                    <div className='flex items-center gap-1'>
                        <IoCartOutline />
                            <h5>Cart</h5>
                    </div>
                </div>
           </div>
        </div>
    )
}