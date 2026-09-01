import recat, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { FiMenu } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
const Navbar = () => {
    const [isOpen, setisOpen] = useState(false)
    const [activeSection, setactivesection] = useState("")
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handlescrolled = () => {
            setScrolled(window.scrollY > 50)
        };

        window.addEventListener("scroll", handlescrolled);
        return () => window.removeEventListener("scroll", handlescrolled)

    }, [])

    const handlemenuItemclick = (sectionId) => {
        setactivesection(sectionId)
        setisOpen(false);

        const section = document.getElementById(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: "smooth" })
        }
    }

const menuItem = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    // { id: "experince", label: "Experince" },
    { id: "work", label: "Work" },
    { id: "education", label: "Education" },
];

return (
    
      <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
     scrolled ? "bg-[#050414]/50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="text-white py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">sohel</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Abdul</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300">
          {menuItem.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handlemenuItemclick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex space-x-4">
          <a
            href="https://github.com/sohelabdul898-boop"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec]"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/abdul-sohel-6418733b8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3B53mXweVAQh%2BlCRfw7jsFag%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec]"
          >
            <FaLinkedin size={24} />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setisOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setisOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
            {menuItem.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handlemenuItemclick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
            <div className="flex space-x-4">
              <a
                href="https://github.com/sohelabdul898-boop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-sohel-6418733b8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3B53mXweVAQh%2BlCRfw7jsFag%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  )
};
        
    

export default Navbar;