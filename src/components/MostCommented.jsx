import React ,{useEffect,useState} from "react";
import authors from "../api/authors";

const MostCommented=()=>{
    const [sortedAuthors,setSortedAuthors]=useState([]);


    useEffect(()=>{
        const authorWithComments=authors.map((author)=>{
            const storedComments=JSON.parse(localStorage.getItem(`comments-${author.id}`)||"[]");
              return{
                ...author,
                commentCount:storedComments.length,
                comments:storedComments,
              };
        })
        // authorWithComments.sort((a,b)=>b.commentCount-a.commentCount);
        //  setSortedAuthors(authorWithComments);

        .filter((author)=>author.commentCount>0)
        .sort((a,b)=>b.commentCount-a.commentCount);

        setSortedAuthors(authorWithComments);

    },[]);

    return (
         <div className="bg-black min-h-screen p-10 text-white">
            <h1 className="text-3xl text-amber-200 font-bold mb-6">
            Most  Commented Authors
            </h1>
            {sortedAuthors.map((author)=>(
                <div key={author.id}
                 className="bg-gray-800 p-6 mb-6 rounded-xl "
                >
                    <h2 className="text-xl font-bold ">
                        {author.name}
                    </h2>
                    <img src={author.image} 
                    className="sm:h-200 h-20 w-full object-cover rounded my-3"
                    />
                    <p className="text-amber-400 font-semibold mt-2">
                        {author.commentCount }
                    </p>

                    {author.comments.map((c,i)=>(
                        <div key={i} className="bg-gray-900 text-white p-2  mt-2 rounded-md ">
                                 {c}
                        </div>
                    ))}
                  
               </div>
            ))}
         </div>
        
    )
}

export default MostCommented;