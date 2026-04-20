import { FaWhatsapp } from "react-icons/fa";
import { LuPhoneCall } from "react-icons/lu";
import '../styles/footer.css'
import { BsDot } from "react-icons/bs";
import { AiOutlineCopyrightCircle } from "react-icons/ai";

const Footer = () => {
  return (
    <div className="footer-container  p-10 mt-10">
        <div className="flex  gap-40">
                    <div>
            <h2 className="text-4xl font-bold">MegaMart</h2>
            <h4 className="mt-5">Contact Us</h4>
            <div className="flex gap-1.5">
                <FaWhatsapp className="mt-1" />
                <div className="">
                    <h4>Whatsapp</h4>
                    <h4>+1 202-918-2132</h4>
                </div>
            </div>

            <div className="flex gap-1.5 mt-5">
                <LuPhoneCall className="mt-1" />
                <div className="">
                    <h4>Whatsapp</h4>
                    <h4>+1 202-918-2132</h4>
                </div>
            </div>

            <div className="mt-5">
                <h4>Download App</h4>
                <div className="flex gap-1 mt-2">
                    <img width={80} height={80} src="/assets/playstore (1).png" alt="" />
                    <img width={80} height={80} src="/assets/appstore.png" alt="" />
                </div>
            </div>
        </div>
        {/* second section */}
        <div className="second-row">
            <h3>Most Popular Categories</h3>
            <hr className="mt-2" />
            <div className="mt-5">
                <div className="flex items-center"><BsDot />Staples</div>
                <div className="flex items-center"><BsDot />Beverages</div>
                <div className="flex items-center"><BsDot />Personal Care</div>
                <div className="flex items-center"><BsDot />Home Care</div>
                <div className="flex items-center"><BsDot />Vegetables & Fruits</div>
                <div className="flex items-center"><BsDot />Snacks & Foods</div>
                <div className="flex items-center"><BsDot />Dairy & Bakery</div>
            </div>
        </div>


        {/* third section */}
        <div className="third-row">
            <h3>Customer Services</h3>
            <hr className="mt-2" />
             <div className="mt-5">
                <div className="flex items-center"><BsDot />About Us</div>
                <div className="flex items-center"><BsDot />Terms & Conditions</div>
                <div className="flex items-center"><BsDot />FAQ</div>
                <div className="flex items-center"><BsDot />Privacy Policy</div>
                <div className="flex items-center"><BsDot />E- waste Policy</div>
                <div className="flex items-center"><BsDot />Cancellation & Return Policy</div>
            </div>
        </div>
        </div>

        <hr  className="mt-20"/>
        <div>
            <h5 className="flex justify-center items-center mt-5"><AiOutlineCopyrightCircle />2022 All rights reserved. Reliance Retail Ltd.</h5>
        </div>
    </div>
  )
}

export default Footer