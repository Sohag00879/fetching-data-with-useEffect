import { useEffect, useState } from "react";
import { fetchComments } from "../utils/fetchComments";


const Comments = ({postId}) => {
     const [comments,setComments] = useState([]);

  useEffect(()=>{
    
    async function startFetching () {
        const json = await fetchComments(postId);
        setComments(json)
    }

    startFetching();

  },[postId])

  return (
    <ul>
        {comments.map(comment => <li key={comment.id}>{comment.name}</li>)}
    </ul>
  )
}

export default Comments