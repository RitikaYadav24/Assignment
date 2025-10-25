import React, { useRef, useState } from "react"
import './index.css';
import img from './assets/Images/img.png';

const App = () => {
  const [clicked, setClicked] = useState(0);
  const [prevClicked, setPrevClicked] = useState(0);

  const handleClick = (index) => {
    setPrevClicked(clicked);
    setClicked(index);
  }

  const scrollRef = useRef(null);
  const [images, setImages] = useState([img, img, img,img]);
  const [activeButton, setActiveButton] = useState(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    setActiveButton("left");
    setTimeout(() => setActiveButton(null), 300);
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    setActiveButton("right");
    setTimeout(() => setActiveButton(null), 300);
  };

  const addImage = () => {
    setImages((prev) => [...prev, img]);
  };


  return (
    <>
      <div className="h-screen w-screen bg-[#191B1F] flex items-center justify-around">
      <div className="left w-[45%] h-[88%] bg-[#565657] rounded-2xl">
        
      </div>

      <div className="right w-[44%] h-[88%] flex flex-col items-center justify-between relative overflow-visible">
        <div className="top h-[47%] w-full bg-[#373E44] rounded-2xl shadow-[7px_7px_7px_rgba(0,0,0,2)] flex flex-col items-center justify-around">
          <div className="nav h-[18%] w-[85%] flex items-center justify-center rounded-2xl bg-[#171616] shadow-[0px_5px_8px_rgba(0,0,0,0.3)]">

          <button className={`h-[80%] w-[32%] rounded-xl cursor-pointer text-sm text-gray-400 font-medium mr-1 relative overflow-hidden group
            ${clicked === 0 ? "shadow-[0px_5px_19px_8px_rgba(0,0,0,1)]" : ""}`} onClick={() => handleClick(0)}>

            <span className="absolute top-0 -left-full w-full h-full bg-[#28282f]/30 transition-all duration-500 group-hover:left-0 "></span>
            
            {clicked === 0 && (
              <span 
              key={`about-${clicked}`}
              className={`absolute top-0 left-0 w-full h-full bg-[#28282f] transition-all ease-in-out duration-1000  ${
                        prevClicked < 0
                          ? "animate-slideFromLeft"
                          : prevClicked < 0
                          ? "animate-slideFromLeft"
                          : "animate-slideFromRight"
                      }`}></span>
            )}
            

            <span className={`relative z-10 ${clicked === 0 ? "text-white" : "text-gray-400 "}` }>About Me</span>

          </button>

            <button className={`h-[80%] w-[32%] rounded-xl cursor-pointer text-sm text-gray-400 font-medium mr-1 relative overflow-hidden group transition-all duration-500 ${clicked === 1 ? "shadow-[0px_5px_19px_8px_rgba(0,0,0,1)]" : ""}`} onClick={() => handleClick(1)}>

            <span className="absolute top-0 -left-full w-full h-full bg-[#28282f]/30 transition-all duration-700 group-hover:left-0 "></span>

            {clicked === 1 && (
              <span 
            key={`exp-${clicked}`}
            className={`absolute top-0 left-0 w-full h-full bg-[#28282f] transition-all ease-in-out duration-1000 ${
                        prevClicked < 1
                          ? "animate-slideFromLeft"
                          : "animate-slideFromRight"
                      }`}></span>
            )}
            

            <span className={`relative z-10 ${clicked === 1 ? "text-white" : "text-gray-400"}`}>Experiences</span>

          </button>

          <button className={`h-[80%] w-[32%] rounded-xl cursor-pointer text-sm text-gray-400 font-medium mr-1 relative overflow-hidden group transition-all duration-500 ${clicked === 2 ? "shadow-[0px_5px_19px_8px_rgba(0,0,0,1)]" : ""}`} onClick={() => handleClick(2)}>

            <span className="absolute top-0 -left-full w-full h-full bg-[#28282f]/30 transition-all duration-1000 group-hover:left-0 "></span>

            {clicked === 2 && (
              <span 
            key={`rec-${clicked}`}
            className={`absolute top-0 left-0 w-full h-full bg-[#28282f] transition-all ease-in-out duration-500 ${
                        prevClicked < 2
                          ? "animate-slideFromLeft"
                          : "animate-slideFromRight"
                      }`}></span>
            )}

            <span className={`relative z-10 ${clicked === 2 ? "text-white" : "text-gray-400"}`}>Recommended</span>
            
          </button>

          </div>

            <hr className="bg-linear-to-r from-gray-300 to-gray-700 w-[1%] h-[9%] border-[#373E44] rounded-2xl mx-auto absolute top-[23%] right-[2%] -translate-x-1/2 -translate-y-1/2 shadow-[0px_2px_7px_rgba(0,0,0,2)]"/>
            
            <i class="ri-question-line text-gray-400 text-2xl absolute top-[2%] right-[94%]"></i>

          <div className="body w-[85%] md:w-[85%] xl:w-[80%] leading-5 md:leading-5 lg:leading-6 xl:leading-7">
            <p className="text-gray-400 text-xs md:text-sm lg:text-base xl:text-base wrap-break">Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.</p>
            <p className="text-gray-400 mt-2 text-xs md:text-sm lg:text-base xl:text-base wrap-break">I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...</p>
          </div>
        </div>

        <hr className="border-2 border-[#373E44] mt-1  w-[80%] mx-auto shadow-[0px_5px_7px_rgba(0,0,0,2)]"/>
        
        <div className="bottom h-[47%] w-full flex flex-col items-center justify-around bg-[#373E44] rounded-2xl shadow-[7px_7px_7px_rgba(0,0,0,2)] ">
          <div className="nav h-[18%] w-[85%] flex items-center justify-between rounded-2xl ">
            <div className="left h-full w-[25%] bg-[#171616] rounded-2xl">
              <div className="h-full w-full text-white font-medium text- flex items-center justify-center">
                Gallery
                </div>
            </div>

            <div className="right h-full w-[50%] flex items-center justify-between">

              <button
              onClick={addImage}
              className="h-[90%] w-[55%] rounded-4xl shadow-[inset_1px_3px_10px_rgba(255,255,255,0.2),7px_9px_5px_rgba(0,0,0,0.5)] text-white font-medium text-xs cursor-pointer transform transition-transform duration-150 active:scale-105">
                <i class="ri-add-line mr-1"></i>
                ADD IMAGE
              </button>

              <i 
              onClick={scrollLeft}
              class={`ri-arrow-left-line h-[70%] w-[14%] rounded-full flex items-center justify-center text-gray-400 bg-[#282727ce] shadow-[0px_0px_17px_5px_rgba(110,140,150,0.4)] cursor-pointer transition-all duration-150
              ${activeButton === "left" 
      ? "bg-slate-500 text-white" 
      : "text-gray-400 bg-[#282727ce] hover:bg-[#292929]"}
              `}></i>

              <i 
              onClick={scrollRight}
              class={`ri-arrow-right-line h-[70%] w-[14%] rounded-full flex items-center justify-center text-gray-400 bg-[#282727ce] shadow-[0px_0px_17px_5px_rgba(110,140,150,0.4)] cursor-pointer
              ${activeButton === "right" 
      ? " text-white bg-slate-500" 
      : "text-gray-400 bg-[#282727ce] hover:bg-[#292929]"}
              `}></i>

            </div>
          </div>

          <i class="ri-question-line text-gray-400 text-2xl absolute bottom-[39%] right-[94%]"></i>

          <div
        ref={scrollRef}
        className="img h-[65%] w-[86%] flex items-end justify-around space-x-6 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {images.map((imageSrc, index) => (
          <div key={index} className="h-[90%] w-[30%] shrink-0 flex items-end ">
            <img
              className="h-[90%] w-[99%] object-cover rounded-xl grayscale hover:grayscale-0 
                   transition-all duration-500 ease-in-out 
                   hover:-translate-y-2 hover:rotate-[-2deg]
                   hover:shadow-[0px_10px_25px_rgba(0,0,0,0.5)]
                   hover:h-[94%] hover:w-full hover:scale-108
                   relative z-10"
              src={imageSrc}
              alt={`img-${index}`}
            />
          </div>
        ))}
      </div>

        </div>

      </div>
        <hr className="border-2 border-[#373E44]  w-[35%] mx-auto absolute bottom-[3%] left-[75%] -translate-x-1/2 -translate-y-1/2 shadow-[0px_5px_7px_rgba(0,0,0,2)]"/>

      </div>
    </>
  )
}

export default App
