import React from "react";
import {FaInstagram,FaLinkedin,FaGithub} from"react-icons/fa"
function Footer() {
    const handlescroll =(sectionId)=>{
const section = document.getElementById(sectionId)
    if (section) {
        section.scrollIntoView({behavior:"smooth"})
    }
    }
    return(
       <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">Sohel Abdul</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            // { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handlescroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaGithub />, link: "https://github.com/sohelabdul898-boop" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/abdul-sohel-6418733b8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3B53mXweVAQh%2BlCRfw7jsFag%3D%3D" },
           
           
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Sohel Abdul. All rights reserved.
        </p>
      </div>
    </footer>
    )
}
export default Footer