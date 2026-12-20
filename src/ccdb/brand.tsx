import { useState } from 'react';
import { Link } from 'react-router-dom';
import { media } from './media';
export function Brand(){const [missing,setMissing]=useState(false);return <Link className="brand" to="/" aria-label="Centro Cultural Don Bosco, inicio">{!missing?<img src={media.logo} alt="Centro Cultural Don Bosco" onError={()=>setMissing(true)}/>:<span className="brand-fallback">CCDB <small>Centro Cultural Don Bosco</small></span>}</Link>}
export function Photo({src,alt}:{src:string;alt:string}){const [missing,setMissing]=useState(false);return <div className="photo">{!missing?<img src={src} alt={alt} onError={()=>setMissing(true)}/>:<div className="photo-fallback"><span>CCDB</span><small>Centro Cultural Don Bosco</small></div>}</div>}
