const KEY='careflow-likes';
export function getLikes():string[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
export function isLiked(id:string){return getLikes().includes(id);}
export function toggleLike(id:string):boolean{const s=new Set(getLikes());const on=!s.has(id);on?s.add(id):s.delete(id);localStorage.setItem(KEY,JSON.stringify([...s]));window.dispatchEvent(new CustomEvent('careflow-likes'));return on;}
