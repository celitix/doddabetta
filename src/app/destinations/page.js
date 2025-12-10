
import Image from 'next/image'

const places = [
  {
    title: "Botanical Gardens",
    description: `Among the places to visit in Ooty, Botanical Garden is must visit a place. The Botanical garden Ooty is situated at the downhill of Doddabetta. The garden is in a spread of 55 hectares. The botanical garden was established in 1848. Thousand species of floras can be viewed in the garden cared in terrace style. Visit timing of Botanical Garden is from 7:00 a.m. to 6:30 p.m. Tickets of 30 rupees and 15 rupees is charged as entry fee for adults and children.`,
    image: "/assets/botanical-garden.jpg",
  },
  {
    title: "Rose Garden",
    description: `Beautiful Rose Garden is situated in Elk Hill in Vijyanagaram among famous places to visit in Ooty, Tamil Nadu. The garden is situated at 2200 meters. The garden hosts more than 20,000 varieties of roses. The garden has received the Garden of Excellence Awards for the best rose garden in South Asia. The Rose-garden features a rose variety named after the chief minister of Tamil Nadu J. Jayalalithaa. Garden opens its gate from 7:30 a.m. to 6:45 p.m.`,
    image: "/assets/rose-garden.jpg",
  },
  {
    title: "Avalanche Lake",
    description: `Avalanche Lake view and visit offers everything that nature lover wants. The lake is a famous visit spot in places to visit in Ooty. Avalanche Lake is situated 28 kilometres away from Ooty. The place has got its name by the landslide happened and made this beautiful picnic spot. The place offers a beautiful camp location. The lake is surrounded by lush green mountains. Orchids, flowers, camping site, trekking up to Bhavani hills, are the favourite activities to enjoy during a halt at a lake.`,
    image: "/assets/avalanche.jpg",
  },
  {
    title: "Catherine Falls",
    description: `Catherine Fall is located in Kotagiri in Tamil Nadu. The Catherine Waterfalls is 250 feet high. Catherine fall is also known as Geddhehaada Halla by locals. The meaning of Geddhehaada Halla is Foothills Dale River. This monumental waterfall was named by M. D. Cockburn. Cockburn had introduced by Coffee Plantation to Kotagiri. He has named the waterfall after his wife. The fall is at full brim after the monsoon season which will be the best time to experience the fall.`,
    image: "/assets/catherine.jpg",
  },
  {
    title: "Sim’s Park",
    description: `Sim Park is situated in Coonoor in Tamil Nadu. The garden is spread over 12 hectares of natural undulating land. The Sim Park was established in the year of 1874 by J.D Sim and Major Murray. The park holds fruit and vegetables show every year. The Sim Park holds more than 1000 species of plants. The park is open all days in a week from morning 9:00 a.m. to 6:00 p.m. The entry fee in a park is 30 and 15 rupees for adults and children respectively.`,
    image: "/assets/sim-park.jpg",
  },
  {
    title: "Emerald Lake",
    description: `The Emerald Lake is a gem among the Nilgiri Range. The lake is situated 25 kilometres away from town Ooty. The emerald lake lies in a part of the silent valley. The lake is a perfect viewpoint to experience the green surrounding, blue sky, chirping birds. The lake is also blessed with natural tea plantation. The beautiful place is perfect to spend a refreshing and relaxing day enjoying with a cup of tea.`,
    image: "/assets/emerald-lake.jpg",
  },
];


const page = () => {
  return (
    <>
{/* intro text */}
<section className="">
  <div className="max-w-5xl mx-auto py-16 px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-[#21c40b] text-center mt-12">
       Nearby destinations of Doddabetta peak
      </h2>
      <div className="w-24 h-1 bg-gray-400 mx-auto mt-3 "></div>
  </div>
</section>


{/* Alternate text image se4ction */} 

 <section className="w-full bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto px-4 space-y-20">
        {places.map((place, index) => (
          <div
            key={index}
            className={`flex flex-col lg:flex-row ${
              index % 2 === 1 ? "lg:flex-row-reverse" : ""
            } items-center gap-8`}
          >
            <div className="relative w-full lg:w-1/2 h-72 lg:h-96 overflow-hidden rounded-2xl shadow-md">
              <Image
                src={place.image}
                alt={place.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="bg-[#ededed] w-full lg:w-1/2  p-6 rounded-2xl shadow-md">
              <h2 className="text-3xl font-semibold mb-3 text-[#21c40b] uppercase">
                {place.title}
              </h2>
              <p className="text-gray-600 my-4 leading-relaxed ">
                {place.description}
              </p>
             
              
            </div>
          </div>
        ))}
      </div>
    </section>

    </>
  )
}

export default page