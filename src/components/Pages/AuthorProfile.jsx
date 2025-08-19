import React from 'react';
import { useParams } from 'react-router-dom';
// import { CiHeart } from "react-icons/ci";
import { AiOutlineLike } from "react-icons/ai";
import { AiOutlineDislike } from "react-icons/ai";
import { useState,useEffect } from 'react';

import authors from "../../api/authors";
const AuthorProfile = () => {
    const[comment,setComment]=useState("");
    const[comments,setComments]=useState([]);
    const[likeCount,setLikeCount]=useState(50);
    const[dislikeCount,setDislikeCount]=useState(25);
    const[activeBtn,setActiveBtn]=useState("none");
    const {id}=useParams();

    useEffect(()=>{
      const storedLikes=localStorage.getItem(`likeCount-${id}`);
      const storedDislikes=localStorage.getItem(`dislikeCount-${id}`);
      // trial
      // const totalComment=comments.length;

      if(storedLikes) setLikeCount(Number(storedLikes));
      if(storedDislikes)setDislikeCount(Number(storedDislikes));
    },[id]);
   
    useEffect(()=>{
      const stored=localStorage.getItem(`comments-${id}`);
      if(stored){
        setComments(JSON.parse(stored));
      }
    },[id]);

    useEffect(()=>{
      localStorage.setItem(`comments-${id}`,JSON.stringify(comments));

    },[comments,id])

    useEffect(()=>{
      localStorage.setItem(`likeCount-${id}`,likeCount);
    },[likeCount,id]);

    useEffect(()=>{
      localStorage.setItem(`dislikeCount-${id}`,dislikeCount);
    },[dislikeCount,id]);
    
  //  const likeFunction=()=>{
  //     setIsLiked((prevLiked)=>!prevLiked)
     

  //  }
  // const onClickHandler=()=>{
  //           setComments((comments)=>[...comments,comment]);
  // };

  const onClickHandler=()=>{
    const trimmedComment=comment.trim();

    if(trimmedComment===""){
      alert("Please Enter a comment");
      return;
    }
    setComments((comments)=>[...comments,trimmedComment]);
    setComment("");
  }


  const onChangeHandler=(e)=>{
    setComment(e.target.value);
  }

  const handleReactionClick=(reaction)=>{
           if(activeBtn=="none"){
            if(reaction=="like"){
               setLikeCount(likeCount+1);
               setActiveBtn("like")
            }
            else if (reaction=="dislike"){
              setDislikeCount(dislikeCount+1);
              setActiveBtn("dislike");
            }
           }
           else if(activeBtn===reaction){
            if(reaction==="like")
            {
              setLikeCount(likeCount-1);
            }
            else if(reaction==="dislike"){
              setDislikeCount(dislikeCount-1);
            }
            setActiveBtn("none");
           }
  };
   
  const author=authors.find((a)=>a.id===parseInt(id));
    return (

    <div className='p-20  bg-black  min-h-screen '>
   {/* <div className='bg-gray-900 p-3 rounded-xl shadow-xl max-w-6xl mx-auto'> */}
     <h1 className='text-4xl  text-amber-50 font-bold mb-2  rounded-2xl'>{author.name}</h1>
     
         <img  className='sm:h-200  h-50  object-cover p-6 rounded-xl mb-6 w-full '
          src={author.image} />
          <p className='text-gray-300 text-lg font-semibold mt-4 leading-relaxed'>
              {author.data}
          </p>
         
         <div className='flex flex-row gap-5 '>
         <button
         className={`sm:px-10 px-4   rounded-xl  sm:py-2 m-6 sm:rounded-md transition-all duration-300
            ${activeBtn === "like" ? "bg-white text-red-900" : "bg-gray-800 text-white"}`}

            onClick={()=>{handleReactionClick("like")}}
         >
        <AiOutlineLike className='text-3xl'/>{likeCount}

         </button>
         <button
          className={ `sm:px-15 py-2 px-4 sm:py-4  m-6 rounded-xl sm:rounded-md transition-all duration-300 
             ${activeBtn==="dislike"? " bg-white text-red-900 ":"bg-gray-800 text-white "}
            ` }onClick={()=>{handleReactionClick("dislike")}}
         > <AiOutlineDislike className='text-3xl' />{dislikeCount}</button>
          {/* </div> */}
             
              
               </div>
                <div className='mt-6'>
                        <h3 className='text-white text-xl mb-2'>
                          Add a comment 
                        </h3>
                        <textarea
                          value={comment}
                          onChange={onChangeHandler}
                          className='w-full p-5 rounded bg-gray-800 text-white'
                          placeholder='Write something'
                         id=""/>
                         <button
                          onClick={onClickHandler}
                          className='mt-2 px-4 py-2 bg-white text-black rounded'
                         >
                                Submit
                         </button>

                         <div className='rounded-3xl h-50 bg-gray-800 p-6 mt-6 '>
                          <h3 className='text-white font-bold mt-4 text-lg'>
                          Comments:
                          </h3>
                          {comments.map((text,index)=>(
                           <div
                            key={index}
                              className="bg-gray-900 text-white p-4 rounded-lg my-2 shadow-md"
                               >
                            {text}
                          </div>
                          ))}

                          <h3>
                           {comments.length}
                          </h3>
                          
                         </div>
          </div>
    </div>
  );
}

export default AuthorProfile;
