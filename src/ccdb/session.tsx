import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { api, ApiError } from './api';
import type { Identity,Permissions } from './api';
type Session={me:Identity|null;permissions:Permissions|null;loading:boolean;error:string;load:()=>Promise<Identity|null>;logout:()=>Promise<void>;has:(...codes:string[])=>boolean};
const Context=createContext<Session|null>(null);
export function SessionProvider({children}:{children:ReactNode}){
 const [me,setMe]=useState<Identity|null>(null),[permissions,setPermissions]=useState<Permissions|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
 async function load(){setError('');try{const identity=await api<Identity>('/auth/me','GET',undefined,true);const grants=identity.mfaEnrollmentRequired?null:await api<Permissions>('/rbac/me','GET',undefined,true);let profile:Identity['profile'];if(!identity.mfaEnrollmentRequired){try{const result=await api<{rel_persona_id:NonNullable<Identity['profile']>}>('/members/users/'+identity.id,'GET',undefined,true);profile=result.rel_persona_id;}catch{/* Session remains valid if profile is unavailable. */}}const full={...identity,profile};setMe(full);setPermissions(grants);return full;}catch(e){setMe(null);setPermissions(null);if(!(e instanceof ApiError&&[400,401].includes(e.status)))setError('No se pudo conectar o validar la sesión. Comprueba el backend.');return null;}finally{setLoading(false);}}
 useEffect(()=>{void load();},[]);
 async function logout(){try{await api('/auth/logout','POST',{},true);}finally{setMe(null);setPermissions(null);}}
 const has=(...codes:string[])=>codes.some(c=>permissions?.permisos.some(g=>g.code===c));
 return <Context.Provider value={{me,permissions,loading,error,load,logout,has}}>{children}</Context.Provider>;
}
export function useSession(){const s=useContext(Context);if(!s)throw Error('SessionProvider requerido');return s;}
