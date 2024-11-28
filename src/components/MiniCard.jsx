import React from 'react'

const MiniCard = ({image, title, desc1, desc2}) => {
  return (
    <div className="bg-white lg:rounded-2xl md:rounded-lg  shadow-sm text-left flex  items-center tilt-right1 lg:py-4 lg:px-5 lg:w-[21rem]  md:w-56 md:p-1">
              <span className="bg-[#9747FF26] md:p-2 lg:rounded-xl lg:p-4 md:rounded-lg">
                <img src={image} alt={`${image} icon`} />
              </span>
              <span className="ml-4">
                <p className="font-semibold">{title}</p>
                <p className="lg:text-sm md:text-[10px] leading-4">
                  {desc1} <br /> {desc2}
                </p>
              </span>
            </div>
  )
}

export default MiniCard