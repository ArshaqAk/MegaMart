import Image from "next/image";
import Header from '../app/Components/Header'
import Hero from "./Components/Hero";
import SmartPhones from "./Components/SmartPhones";
import TopCategories from "./Components/TopCategories";
import Footer from "./Components/Footer";
import TopElectronicBrands from "./Components/TopElectronicBrands";
import DailyEssentials from "./Components/DailyEssentials";

export default function Home() {
  return (
    <>
     <Header/>
     <Hero/>
     <SmartPhones/>
     <TopCategories/>
     <TopElectronicBrands/>
     <DailyEssentials/>
     <Footer/>
    </>
  );
}
