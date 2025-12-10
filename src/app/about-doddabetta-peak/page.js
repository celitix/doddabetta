import { FaTree, FaBinoculars, FaCamera } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';


const aboutpage = () => {

 const activities = [
    {
      title: "Trekking",
      icon: <FaTree className="text-white text-3xl" />,
      description:
        "The place offers a simple and pleasant trek up to the top. With each step, trek gives a wide view of the place. The cool windy way fills an enthusiast and wishes to move more to take a glance at the Dodabetta Peak point.",
    },
    {
      title: "Birding",
      icon: <FaBinoculars className="text-white text-3xl" />,
      description:
        "Reaching early morning to Doddabetta Peak will give you chance to encounter the most beautiful species of birds. Nature lovers can enjoy bird watching and sightseeing.",
    },
    {
      title: "Sightseeing",
      icon: <FaCamera className="text-white text-3xl" />,
      description:
        "Nilgiri range offers the best of sight views from mountain peak points. Doddabetta peak point is easy to trek for everyone and enjoy the panoramic view of the British era town.",
    },
  ];

  return (
  <>
{/* why travel to doddabetta peak */}
<section>
    <div className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#21c40b] text-center mt-12">
           Why travel to Doddabetta?
          </h2>
          <div className="w-24 h-1 bg-gray-400 mx-auto mt-3 "></div>
      </div>
</section>


{/*============= About section =============*/}
 <section className="relative bg-cover bg-center text-white py-16" style={{ backgroundImage: "url('/assets/hero2.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative flex justify-center items-center ">
        <div className="bg-[#ededed] bg-opacity-80 p-12 rounded-md shadow-lg max-w-6xl w-full mx-4 border-gray-400 border-4">
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-[#21c40b] mb-4 text-center">
            A Tourist Trap
          </h2>
          <p className="text-base sm:text-lg lg:text-lg mb-8 text-center text-gray-600">
            Doddabetta, a mountain at the top giving a bird view watches to the <Link href="https://en.wikipedia.org/wiki/Nilgiri_Mountains" target='_blank' rel='noopener noreferrer' className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Nilgiri hills</Link>. Among Ooty tourist places, most famous, Doddabetta is situated in Tamil Nadu, in the south of India. Doddabetta Peak is the highest mountain peak in Nilgiri Ranges. The peak point stands tall at a height of 2637 meters. Doddabetta has situated 9 km away from Ooty. <Link href="/"  className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Doddabetta</Link> has made its place is the fourth highest peak point in South India. While visiting Ooty, Doddabetta viewpoint definitely catches attention to make you awestruck with the view of the peak offers.
          </p>
           <ul className="list-disc pl-4 space-y-2 text-lg sm:text-xl text-left text-gray-600">
            <li>A reserved forest area near the Peak point.</li>
            <li>Public view telescope at hilltop to view enthralling sight.</li>
            <li>Rich and untouched flora around the highest peak.</li>
          </ul>
        </div>
      </div>
    </section>

 {/*============= Text and image section =============*/}   
  <section className="w-full bg-white py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 px-6">

        {/* LEFT TEXT SECTION */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-bold text-[#21c40b]">Flora & Fauna</h2>

          <p className="text-gray-700 leading-relaxed">
            Doddabetta Peak offers a lush green view. The peak is covered with flora. The most kind of flowers or grasses can be witnessed are sholas and rhododendrons. Nilgiri range holds the glory of nourishing 25 types of trees in sholas. The rich shola grassland and forest cover has made the Doddabetta peak a dream view sight. The shola vegetation had made the Doddabetta Peak rich in vegetation.
          </p>

          <p className="text-gray-700 leading-relaxed mt-4">
            While making way up to many of the Ooty tourist places, a way will mesmerize you with full blooming rhododendrons. Rhododendrons, being the national flowers of Nepal can be a witness in the Nilgiri ranges high mountain peak. From small blooming trees to large cluster of flowery shrubs the peak offers it all. Doddabetta peak flourish with rhododendron brings back the images of movies scene and valleys we dream.
          </p>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="w-full">
          <div className="relative w-full h-72 md:h-full rounded-lg overflow-hidden shadow-md">
            <Image
              src="/assets/flora.jpg"
              alt="Flora and Fauna"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

      </div>
    </section>

  {/* cards section */}
 <section className="py-16 bg-[#ededed]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {activities.map((item, index) => (
            <div
              key={index}
              className="
                group bg-white p-8 rounded-lg shadow-md text-center 
                transition transform duration-300 
                hover:-translate-y-2 hover:shadow-xl
              "
            >
              {/* ICON + GLOWING RING */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                {/* Glowing Ring */}
                <div
                  className="
                    absolute inset-0 rounded-full border-4 border-green-400 
                    transition duration-300 
                    group-hover:scale-110 group-hover:shadow-[0_0_12px_3px_rgba(34,197,94,0.7)]
                  "
                ></div>

                {/* Main Icon Circle */}
                <div
                  className="
                    w-full h-full rounded-full bg-green-500 
                    flex justify-center items-center shadow-md
                  "
                >
                  {item.icon}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>

              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

{/* image and text section */}
 <section className="w-full py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-10 px-6">

        {/* LEFT IMAGE SECTION */}
         <div className="w-full">
          <div className="relative w-full h-72 md:h-full rounded-lg overflow-hidden shadow-md">
            <Image
              src="/assets/telesco.jpg"
              alt="Telescope House"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT TEXT SECTION */}
       <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-bold text-[#21c40b]">Telescope House</h2>

          <p className="text-gray-700 leading-relaxed">
            Telescope House is situated at the top peak of the Doddabetta. The telescope house was opened on 18 June 1983, for public view. The house was set up and maintained by the Tamil Nadu Tourism Development Corporation. Telescope house is a basically an observatory situated at the peak. Households a two-telescope to let visitors view the amazing view of the town Ooty or to engulf the mesmerizing mountain peak points. The place offers something for every age group. It has a small area with swings for kids to enjoy and fresh breeze place for adults to sit and enjoy.
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
             360O view of the Ooty town and Mountain View from Telescope House.
            </li>
            <li>
              The distance between Telescope House from Ooty bus stand is 22 km.
            </li>
            <li>
              Every day the telescope house has 700 visits even in offseason.
            </li>
          </ul>
        </div>
      </div>

    </section>
  </>
  )
}

export default aboutpage