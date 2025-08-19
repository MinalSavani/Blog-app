import React from 'react';
import blog from "../assets/blog.webp"
const Home = () => {
  return (
    <div className=' flex flex-col  sm:flex-row  px-10 py-10 bg-black min-h-screen '>
      <div className='w-1/2 flex  flex-col gap-4  '>
      <h1 className='text-3xl tracking-wider  font-semibold  text-amber-100'>
          Hi, I m Writely
     </h1>
        <ul className='text-amber-50 tracking-wider space-y-7 text-xl'>
            <li>
                    Markdown & Rich Editor  Craft posts with simplicity or advanced formatting.
            </li>
            <li>
                Interactive Community Comment, like, and connect with fellow writers.
            </li>
            <li>
                Engagement-based Sorting  Explore articles by most liked or most discussed.
            </li>
        </ul>
        
      </div>
       <div className="w-1/2">
        <img src={blog} alt="Blog Preview" className="ml-8 mr-3 max-w-full h-[400px]  object-contain rounded-xl shadow-lg" />
      </div>
      
     
    </div>
  );
}

export default Home;
