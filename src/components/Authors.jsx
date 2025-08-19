import React from "react";
import authors from "../api/authors";
// import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Authors=()=>{
  const navigate=useNavigate();
  const handleProfileClick=(authorId)=>{
    navigate(`/author/${authorId}`);
  }

  return (
    <div className="p-8 bg-black min-h-screen">
      <h1 className="text-3xl mt-4  tracking-wider  font-semibold  text-amber-100 mb-7 ">
        Meet the Authors</h1>
     <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-6">
      {authors.map((item)=>(
        <div
        key={item.id}
        className="bg-stone-900 shadow-lg border-white/10 hover:scale-120 duration-300  ">
           <img
            src={item.image}
            alt={item.name}
            className="w-full h-72 object-cover rounded-md mb-4"
            />
            <h2 className="text-gray-200 text-xl p-5 font-semibold mb-2 text-center">
              {item.name}
            </h2>

            <div className="flex justify-center">
               <button
               onClick={()=>handleProfileClick(item.id)}
                className=" tracking-normal font-bold font-mono bg-teal-200 mt-3 mb-5 hover:bg-teal-300  text-black  px-5 py-3 text-sm rounded-md transition ">
                  Click to View Profile
               </button>
            </div>
        </div>
      ))}

     </div>
     

    </div>
  )
}
export default Authors;