import HeroSection from "./components/hero";
import Image from "next/image";
import Link from "next/link";
import { FaLeaf, FaBolt, FaShieldAlt, FaCogs } from "react-icons/fa";

import { GiMountainClimbing } from "react-icons/gi";
import { FaMountainSun } from "react-icons/fa6";
import { PiBirdBold } from "react-icons/pi";
import { GiMountainRoad } from "react-icons/gi";



export default function Home() {

  const items = [
    { icon: <GiMountainClimbing />, title: "Trekking" },
    { icon: <PiBirdBold />, title: "Birding" },
    { icon: <GiMountainRoad />, title: "Sightseeing" },
    { icon: <FaMountainSun />, title: "Exploring" },
  ];


const attractions = [
    {
      title: "Catherine Falls",
      desc: "A surprise of nature amidst the green valley of Ooty, Catherine Falls view is a charm hidden among the tea estate....",
      img: "/assets/catherine.jpg",
    },
    {
      title: "Avalanche Lake",
      desc: "An avalanche gave its name to this lake, Avalanche Lake lies first on the way to welcome you to Ooty with a great view....",
      img: "/assets/avalanche.jpg",
    },
    {
      title: "Sim’s Park",
      desc: "An artificial park with natural trees and shrubs in coonor. Witness the whole nature at one place in a beautiful garden....",
      img: "/assets/sim-park.jpg",
    },
    {
      title: "Botanical Gardens",
      desc: "The Botanical Garden of the Ooty will entice you and take you to the world of Alice. An enchanted world with flowers....",
      img: "/assets/botanical-garden.jpg",
    },
    {
      title: "Rose Garden",
      desc: "Beautiful Rose Garden is situated in Elk Hill in Vijyanagaram among famous places to visit in Ooty, Tamil Nadu. The garden is situated at...",
      img: "/assets/rose-garden.jpg",
    },
    {
      title: "Emerald Lake",
      desc: "The lake justifies with the name Emerald. Situated like a gem in between Doddabetta Peak Ooty, the lake is a treasure to watch....",
      img: "/assets/emerald-lake.jpg",
    },
  ];

  return (
<>
{/*============= Hero section =============*/}
<HeroSection /> 

{/*============= information section =============*/}
  <section className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[35%_65%]">
        
        {/* LEFT GREEN BLOCK */}
        <div className="bg-[#21c40b] text-white flex flex-col justify-center items-center px-8 py-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center leading-tight">
            Highest <br /> Mountain In <br /> The Nilgiri <br /> Hills
          </h2>
        </div>

        {/* RIGHT CONTENT */}
        <div className="px-6 md:px-10 py-10 flex flex-col justify-center">
          <p className="text-gray-700 leading-relaxed mb-6">
            A “Land of Tamil”, Tamil Nadu is situated in the South of India. Tamil Nadu has India’s own Queen of Hill Stations Ooty.
            Ooty is situated in Nilgiri hills. Nilgiri Hills is a host to many
            beautiful hill <Link href="/destinations" className='font-semibold text-blue-600 hover:text-blue-700 hover:underline'>destinations</Link>.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Ooty had been the favourite location in Nilgiri of John Sullivan, besides Ooty, there stands a tall glory also has a meaning of Big Hill, Doddabetta. It is 9 km away from Ooty. Doddabetta is a famous tourist attraction in the south from all over India. Being the Highest point in Nilgiri, Dodda gives the full view of Ooty.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Doddabetta is situated on the Nilgiri ranges and stands at a height of 2637 metres. This peak gives you enchanting views 
            of hills, clouds, plains, terrains, toy trains, lakes, and more — with views similar to Switzerland.
          </p>

          <Link
            href="#"
            className="text-green-600 font-semibold text-lg mt-4 inline-block hover:text-[#21c40b] underline underline-offset-8"
          >
            Know More
          </Link>
        </div>
      </div>
    </section>

{/*============= icon section =============*/}
   <section className="bg-[#414548] py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* Circle Icon */}
            <div className="
              w-28 h-28 
              rounded-full 
              bg-[#21c40b] 
              flex items-center justify-center 
              text-white text-4xl
              transition-all duration-300
              group-hover:bg-white
              group-hover:text-green-500
            ">
              {item.icon}
            </div>

            {/* Title */}
            <p className="mt-4 text-white text-lg font-medium transition-colors duration-300 group-hover:text-green-400">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>


{/*============= white strip section =============*/}
<section className="bg-white">
    <div className="max-w-6xl mx-auto py-16 px-6">  
    <h2 className="text-3xl md:text-4xl font-bold text-[#21c40b] text-center">
       Up above the world so high.
      </h2>
      <div className="w-16 h-1 bg-gray-400 mx-auto mt-3 "></div>
    </div>
</section>

{/*============= Hydrangeas At Doddabetta Peak Section =============*/}
 <section className="bg-[#414548] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left Image */}
        <div className="w-full md:w-1/2">
          <div className="relative w-full h-80 md:h-[400px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/assets/Hydrangeas.jpg"
              alt="Beautiful Hydrangeas"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 text-gray-200">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#21c40b] mb-4">
            Hydrangeas At Doddabetta Peak
          </h2>
          <p className="leading-relaxed text-justify text-gray-300">
            The green hill rich in flora peak, Doddabetta is a home to many of the natural budding flowers. The peak is flourished with nature wonderful creation, blooming flowers. Doddabetta besides being the highest point is also famous for many of the blooming flowers. Hydrangeas flowers are one of those blooms. Beside Kurinji which blossoms once in twelve years, Hydrangeas also being in rich blue colour keeps the Doddabetta hills blue. The flowers blossom from spring to autumn. The flower has one non-flower bud surrounded by flowering petals. Hydrangeas are enhancing the look of Nilgiri Hills, serving a delight for many eyes.
          </p>
        </div>
      </div>
    </section>

{/*============= second white strip section =============*/}
<section className="bg-white">
    <div className="max-w-6xl mx-auto py-16 px-6">  
    <h2 className="text-3xl md:text-4xl font-bold text-[#21c40b] text-center">
       Down below a way to Paradise
      </h2>
      <div className="w-16 h-1 bg-gray-400 mx-auto mt-3 "></div>
    </div>
</section>

{/*============= gray strip section =============*/}
<section className="bg-[#414548] py-16">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
    
    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#21c40b]">2,637 m</h2>
      <p className="mt-2 text-gray-50 text-lg">Elevation</p>
    </div>

    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#21c40b]">2,256 m</h2>
      <p className="mt-2 text-gray-50 text-lg">Prominence</p>
    </div>

    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#21c40b]">9 km</h2>
      <p className="mt-2 text-gray-50 text-lg">From Ooty</p>
    </div>

    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#21c40b]">7am–6pm</h2>
      <p className="mt-2 text-gray-50 text-lg">Timing</p>
    </div>

  </div>
</section>


{/*============= Trips people take Section =============*/}
   <section className="py-16 px-6 md:px-16 bg-white text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        Trips People Take
      </h2>
      <div className="w-16 h-1 bg-green-500 mx-auto mt-3 mb-10"></div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto text-left">
        {attractions.map((item, index) => (
          <Link
            href="/destinations"
            key={index}
            className="flex items-start gap-5 group hover:scale-[1.02] transition-transform duration-300"
          >
            {/* Image */}
            <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#58B451]">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>  
</>
  );
}
