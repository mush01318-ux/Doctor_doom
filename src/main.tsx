import { Component, StrictMode } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

class ErrorBoundary extends Component<{children:ReactNode},{err:boolean}> {
  state={err:false};
  static getDerivedStateFromError(){return{err:true};}
  componentDidCatch(e:unknown){console.error(e);}
  render(){
    if(this.state.err) return (
      <div style={{fontFamily:'system-ui',padding:24,maxWidth:430,margin:'40px auto',textAlign:'center'}}>
        <h1 style={{fontSize:20}}>CareFlow Pro</h1>
        <p>Something went wrong loading the app. This is usually a stale cached version.</p>
        <button onClick={()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('careflow')).forEach(k=>localStorage.removeItem(k));}catch{} try{sessionStorage.clear();}catch{} location.hash='#/'; location.reload();}}
          style={{padding:'12px 20px',borderRadius:999,border:0,background:'#0284c7',color:'#fff',fontWeight:700}}>Clear cache &amp; reload</button>
      </div>);
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><ErrorBoundary><App /></ErrorBoundary></StrictMode>
);
