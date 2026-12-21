import { useEffect,useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck,LayoutDashboard,Globe,LogOut,Menu } from 'lucide-react';
import { Brand } from './brand';
import { ThemeControl } from './theme';
import { useSession } from './session';
import { api } from './api';
import { roleNames } from './roles';
import './profile-validation.css';

// Temporary M01 validation stage; existing modules are retained for subsequent assignment.
export const PROFILE_VALIDATION = true;
type Period={desde:string;hasta?:string|null;revocado_en?:string|null};
type History={adscripciones:(Period&{rel_unidad_id:{codigo:string;nombre:string;activo:boolean}})[]};
const modalities:Record<string,string>={RH_VOL:'Voluntariado',RH_PRA:'Pasantía / práctica profesional',RH_MOD:'Modalidad de titulación'};
function active(row:Period){const now=Date.now();return !row.revocado_en&&Date.parse(row.desde)<=now&&(!row.hasta||Date.parse(row.hasta)>now);}
export function ProfileValidation(){
 const s=useSession(),nav=useNavigate();const [open,setOpen]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [history,setHistory]=useState<{id:string;data:History|null;error:boolean}|null>(null);
 const id=s.me?.id,roles=s.permissions?.roles??s.me?.roles??[],member=roles.includes('VOLUNTEER');
 useEffect(()=>{if(!id||!member)return;let current=true;api<History>('/members/users/'+encodeURIComponent(id)+'/history','GET',undefined,true).then(data=>{if(current)setHistory({id,data,error:false});}).catch(()=>{if(current)setHistory({id,data:null,error:true});});return()=>{current=false;};},[id,member]);
 const ownHistory=history?.id===id?history:null;
 const modes=[...new Set((ownHistory?.data?.adscripciones??[]).filter(a=>active(a)&&a.rel_unidad_id.activo&&modalities[a.rel_unidad_id.codigo]).map(a=>modalities[a.rel_unidad_id.codigo]))];
 const labels=roleNames(roles),director=s.permissions?.director===true;
 const name=[s.me?.profile?.nombres,s.me?.profile?.apellidos].filter(Boolean).join(' ')||s.me?.correo;
 const home=director||roles.some(r=>r!=='EXTERNAL_USER')?'/panel':'/personal';
 async function logout(){if(busy)return;setBusy(true);setError('');try{await s.logout();nav('/',{replace:true});}catch{setError('No se pudo confirmar el cierre de sesión en el servidor.');nav('/login',{replace:true});}finally{setBusy(false);}}
 return <div className="workspace profile-validation"><aside className={open?'sidebar open':'sidebar'}><Brand/><span className="eyebrow">ESPACIO CCDB</span><nav><Link aria-current="page" to={home} onClick={()=>setOpen(false)}><LayoutDashboard size={19}/>Inicio</Link><Link to="/" onClick={()=>setOpen(false)}><Globe size={19}/>Portal público</Link><button type="button" className="validation-logout" disabled={busy} onClick={()=>void logout()}><LogOut size={19}/>Cerrar sesión</button></nav></aside><div className="work-main"><header className="work-header"><button type="button" className="secondary" aria-label="Menú" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><Menu size={20}/></button><span>Centro Cultural Don Bosco</span><div className="account"><ThemeControl/><span>{name}</span></div></header><main className="work-content validation-content"><section className="panel validation-card"><div className="validation-icon"><ShieldCheck size={42} aria-hidden="true"/></div><h1>Bienvenido al CCDB</h1><p>{name}</p><p>Has iniciado sesión como</p>{director&&<h2>Director General</h2>}{labels.length?<div className="validation-roles">{labels.map((label,i)=><div key={roles[i]??label}><h2>{label}</h2><small>{roles[i]}</small></div>)}</div>:<p role="alert">Sin rol vigente</p>}{member&&<div className="validation-modalities"><strong>Modalidad institucional</strong>{!ownHistory?<p role="status">Consultando vinculaciones…</p>:ownHistory.error?<p role="alert">No se pudo verificar la modalidad.</p>:modes.length?modes.map(m=><p key={m}>{m}</p>):<p>Sin modalidad vigente registrada.</p>}</div>}<p className="validation-session">Sesión activa</p>{error&&<p role="alert">{error}</p>}</section></main></div></div>;
}
