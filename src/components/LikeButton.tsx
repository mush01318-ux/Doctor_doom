import {useState} from 'react';
import {isLiked,toggleLike} from '../utils/likeStore';
// Heart fills solid red when liked; outline when not. Persisted in localStorage.
export default function LikeButton({id,count,toast}:{id:string;count:number;toast?:(m:string)=>void}){
 const [liked,setLiked]=useState(()=>isLiked(id));
 return <button type="button" aria-pressed={liked} aria-label={liked?'Unlike':'Like'}
  onClick={(e)=>{e.stopPropagation();const on=toggleLike(id);setLiked(on);toast?.(on?'Liked':'Like removed');}}
  className={`flex items-center gap-1 transition-colors cursor-pointer ${liked?'text-red-500':'text-muted-foreground hover:text-red-500'}`}>
  <svg width="16" height="16" viewBox="0 0 24 24" fill={liked?'#ef4444':'none'} stroke={liked?'#ef4444':'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  <span>{count+(liked?1:0)}</span></button>;
}
