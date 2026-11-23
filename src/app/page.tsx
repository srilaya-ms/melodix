
import { Spotlight } from "@/components/ui/spotlight";
import Herosection from "@/components/herosection";
import FeaturedCourses from "@/components/featuredCourses";
import ReviewSection from "@/components/reviewSection";
import EnquirySection from "@/components/enquirySection";
import Link from "next/link";

export default function Home() {
  return (
    <>
   <section className="relative flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center overflow-hidden px-4 text-center">
   <Spotlight  />
   <Herosection/> 
   </section>
  
   <FeaturedCourses/>
   <ReviewSection/>
   <EnquirySection/>

   
   
   </>
  );
}
