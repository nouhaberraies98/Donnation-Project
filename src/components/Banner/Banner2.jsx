import React from 'react' ;
//import Image2 from "../../assets/blog/blog4.png";
import Image from "../../assets/image2.png";
const Banner2 = () => {
  return (
    <div className="bg-slate-100 dark:bg-slate-900 
                    dark:text-white"
    >
      <div className="container md:h-[500px] flex 
                      items-center justify-center py-10 
                      gap-4 sm:grid-cols-2"
      >
      
        {/* text container */}
        
<div className="lg:max-w-[400px] space-y-4">
  <h1 className="text-2xl font-semibold 
                  md:text-4xl mb-4"
  >
    Help the Needy People
  </h1>
  <ul className="flex flex-col gap-2 md:gap-4">
    <li className="font-medium">
      Always give without remembering and 
      always receive without forgetting
    </li>
    <li className="font-medium">
      Giving does not only precede receiving; 
      it is the reason for it.
    </li>
    <li className="font-medium">
      Lorem ipsum dolor sit amet consectetur 
      adipisicing elit.
    </li>
  </ul>
   <button className="btn-primary p-1  mr-4" >Get Started</button>
</div>
  {/* img container */}
        <div >
          <img
            src={Image}
            alt="Image"
            className="mx-auto w-full p-4 md:max-w-full 
                      h-[300px] md:h-[350px] object-cover 
                      rounded-3xl"
          />
        </div>


      </div>
    </div>
  )
}

export default Banner2