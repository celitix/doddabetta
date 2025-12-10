import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/hero1.jpg" 
          alt="Footer Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/70" /> {/* Overlay */}
      </div>

      {/* Footer Content */}
      <div className="relative container mx-auto px-6 py-12 grid md:grid-cols-4 sm:grid-cols-2 gap-10 z-10">
        {/*  Logo */}
        <div>
         <Link href="/"><div className="text-4xl font-bold mb-4 text-green-500">Doddabetta</div></Link>
          <p className="text-gray-300 text-base ">
            Enjoy sweeping mountain views, cool breezes, and the untouched natural beauty of Ooty’s most spectacular viewpoint.
Experience the breathtaking landscapes of Doddabetta, Ooty’s tallest peak, known for its panoramic vistas and refreshing hilltop charm.
          </p>
        </div>

        {/* Recent Posts */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
          <div className="space-y-4">
            {/* Blog Item */}
            <Link href="/blog/surprise-tropic-ooty-hill-station" className="flex items-center gap-3 group ">
              <div className="w-14 h-14 relative flex-shrink-0 rounded overflow-hidden">
                <Image
                  src="/assets/blog1.jpg"
                  alt="Blog thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-300 text-sm group-hover:text-green-500 transition leading-snug">
               A Surprise in Tropic: Ooty Hill Station
              </p>
            </Link>


         
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-300">
            <li><Link href="/" className="hover:text-green-500 transition">Home</Link></li>
            <li><Link href="/about-doddabetta-peak" className="hover:text-green-500 transition">About</Link></li>
            <li><Link href="/destinations" className="hover:text-green-500 transition">Destinations</Link></li>
            <li><Link href="/gallery" className="hover:text-green-500 transition">Gallery</Link></li>
            <li><Link href="/ooty-tourismgetting-there" className="hover:text-green-500 transition">Getting There</Link></li>
            <li><Link href="/blog" className="hover:text-green-500 transition">Blog</Link></li>
          </ul>
        </div>

        {/* Map */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Map</h3>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15644.318825166141!2d76.736449!3d11.401757!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba895ff9e0d4e43%3A0xacfac1b7b6dde179!2sDoddabetta%20Peak!5e0!3m2!1sen!2sus!4v1763622048549!5m2!1sen!2sus"        
            referrerPolicy="no-referrer-when-downgrade"
            width="100%"
            height="200"
            allowFullScreen=""
            loading="lazy"
            className="rounded-lg border-0"
          ></iframe>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative border-t border-gray-600/40 text-center py-4 text-sm text-gray-400 z-10">
        © {new Date().getFullYear()} All Rights Reserved | Built by{" "}
        <Link href="https://www.proactivedigital.in/" target="_blank"   rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-600">Proactive</Link> |{" "}
        {/* <Link href="/disclaimer" className="text-blue-400 hover:text-cyan-600">Disclaimer</Link> */}
      </div>
    </footer>
  );
}
