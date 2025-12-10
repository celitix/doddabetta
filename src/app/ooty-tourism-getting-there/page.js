import Image from "next/image";
import { FaPlane, FaTrain, FaBusAlt, FaCar } from "react-icons/fa";
import Link from "next/link";

const gettingthere = () => {

const cards = [
  {
    title: "AIR TRAVEL",
    icon: <FaPlane className="text-white text-4xl" />,
    description:
      "Coimbatore International Airport is the nearest airport to reach Doddabetta Peak. It is 97 kilometers from the airport and takes approximately 2 hours to reach.",
  },
  {
    title: "TRAIN TRAVEL",
    icon: <FaTrain className="text-white text-4xl" />,
    description:
      "Ooty Railway station is 9.7 kilometers away from Doddabetta. After reaching railway station, booking or opting private cab or taxi will take to Doddabetta peak by road.",
  },
  {
    title: "BUS TRAVEL",
    icon: <FaBusAlt className="text-white text-4xl" />,
    description:
      "Udagamandalam Bus Stand is nearest bus station to reach Doddabetta. Various points of Ooty Tourism can also be explored by taking the short trip of buses.",
  },
  {
    title: "ROAD TRAVEL",
    icon: <FaCar className="text-white text-4xl" />,
    description:
      "Taking a convenient trip by own vehicle or booking cab facility will let you explore many places. Taxi stand is also nearby Doddabetta Peak by 20 minutes.",
  },
];

  return (
<>
{/*============ Climb Up Section =============*/}
<section className="bg-[#ededed]">
<div className="max-w-5xl mx-auto py-16 px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-[#21c40b] text-center mt-12">
       Climb Up Scenic Doddabetta Peak
      </h2>
      <div className="w-16 h-1 bg-gray-400 mx-auto mt-3 "></div>

      <p className="text-gray-700 leading-relaxed mb-6 mt-6">Doddabetta is situated at Ooty-Kotagiri in <Link href="https://en.wikipedia.org/wiki/Nilgiris_district" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Nilgiri district</Link> of Tamil Nadu. The high altitude point Doddabetta peak among the places offered by Ooty Tourism is a worth a visit. The swirling curvy road of the <Link href="https://en.wikipedia.org/wiki/Nilgiri_Mountains" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Nilgiri mountains</Link> ranges gives you wonderful and engaging views. The Mountain ranges making up to the Highest Peak Doddabetta is surrounded by lush green long trees and home to many birds. The natural surround and viewpoints on the way make you believe in nature’s beauty. Ooty owing a tittle of a queen of hill station justify it very well.</p>
</div>
</section>

{/*============= Travel cards =============*/}
<section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl shadow-md p-8 text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-200 hover:border-green-400"
            >
              <div className="flex justify-center mb-5">
                <div className="bg-[#21c40b] p-6 rounded-full shadow-lg">
                  {card.icon}
                </div>
              </div>

              <h3 className="text-[#21c40b] text-lg font-bold tracking-wide mb-3">
                {card.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>


{/*============= Overlay section =============*/}
 <section className="relative w-full h-[30vh] md:h-[20vh] lg:h-[40vh] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/assets/hero1.jpg"     
        alt="Doddabetta Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Glass Box Overlay */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 md:p-10 max-w-6xl text-center">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white drop-shadow-lg">
            More to Go Around doddabetta peak
          </h1>
        </div>
      </div>
    </section>

 {/*============= Text and image section =============*/}   
  <section className="w-full bg-white py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 px-6">

        {/* LEFT TEXT SECTION */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-bold text-[#21c40b]">Coonoor:</h2>

          <p className="text-gray-700 leading-relaxed">
            Coonoor is also another tourist attraction from Ooty Tourism away from 
            Doddabetta Peak. NH81 from Ooty will take to the Coonoor. It is situated 
            in the Nilgiri district in Tamil Nadu. Following the queen of hill 
            station Ooty, Coonoor makes its place in Nilgiri hills being second 
            largest hill station. Some of the hotspots of Coonoor are
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              <Link href="https://en.wikipedia.org/wiki/Pasteur_Institute" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Pasteur Institute</Link> of India is 
              located in Coonoor.
            </li>
            <li>
              World’s heritage Site, oldest Nilgiri mountain railway in India.
            </li>
            <li>
              Lamb’s Rock, a point to enjoy a tea estate and misty view of plains.
            </li>
            <li>
              High altitude tea factory to taste and enjoy samples of teas.
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="w-full">
          <div className="relative w-full h-72 md:h-full rounded-lg overflow-hidden shadow-md">
            <Image
              src="/assets/Coonoor.jpg"
              alt="Coonoor landscape"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

      </div>
    </section>

{/*============= Image and text section =============*/}
    <section className="w-full bg-white py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-10 px-6">

        {/* LEFT IMAGE SECTION */}
         <div className="w-full">
          <div className="relative w-full h-72 md:h-full rounded-lg overflow-hidden shadow-md">
            <Image
              src="/assets/ooty.jpg"
              alt="Ooty landscape"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT TEXT SECTION */}
       <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-bold text-[#21c40b]">Ooty:</h2>

          <p className="text-gray-700 leading-relaxed">
            At one side of Doddabeta lies Coonoor with tea estates, on the other side is the queen of hill station Ooty. The place is also called as Ootacamund. Ooty was Toda tribal land and then covered by East India Company. Ooty tourism presents some interesting places to explore like
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              Stone House, first bungalow in Ooty built by john Sullivan.
            </li>
            <li>
              Tribal research center with tribal museum and huts of toda tribes.
            </li>
            <li>
              Ootacamund Club, where snooker game and rules was originated.
            </li>
            <li>
              Wenlock Downs, shooting spot featured in many Bollywood films.
            </li>
          </ul>
        </div>
      </div>

    </section>
</>
)
}

export default gettingthere