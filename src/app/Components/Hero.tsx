import { IoIosArrowDown } from "react-icons/io";
import '../styles/hero.css'
import Image from "next/image";

const Hero = () => {
  return (
    <div className="hero-container  px-10 mt-5">
       <div className="flex gap-15">
                <div className="active px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Groceries </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Premium Fruits </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Home & Kitchen </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Fashion </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Electronics </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Beauty </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Home Improvment </h4>
            <IoIosArrowDown />
        </div>
        <div className=" px-2 py-1 rounded-2xl category-div flex items-center">
            <h4>Sport, Toys & Luggage </h4>
            <IoIosArrowDown />
        </div>
       </div>

       {/* poster carousel sections */}
       <div className="poster flex  rounded-xl py-5 px-15">
        <div className="flex flex-col justify-center gap-2 w-[50%]">
            <h3 className="text-lg">Best Deal Online on smart watches</h3>
            <h2 className="text-4xl font-semibold">SMART WEARABLE</h2>
            <h4 className="text-lg">UP to 80% OFF</h4>
        </div>
        <div className="w-[50%] flex justify-center items-center">
            <img width={190} height={190} src="/assets/watch.png" alt="" />
            {/* <Image width={50} height={50} src={'../../../public/assets/watch.png'}/> */}
        </div>
       </div>
    </div>
  )
}

export default Hero