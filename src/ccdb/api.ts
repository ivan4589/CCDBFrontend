const base=(import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/,'');
export class ApiError extends Error { status:number; constructor(status:number,message:string){super(message);this.status=status;} }
export type Row=Record<string,unknown>;
export type Identity={profile?:{nombres:string;apellidos:string;fecha_nacimiento?:string};id:string;correo:string;personaId:string;roles:string[];expedienteCompleto:boolean;mfaEnrollmentRequired:boolean};
export type Grant={code:string;scope:string;unitId?:string;institutionId?:string};
export type Permissions={roles:string[];director:boolean;permisos:Grant[]};
async function raw(path:string,method='GET',body?:unknown){
 const headers:Record<string,string>={'X-CCDB-Client':'browser'};
 if(body!==undefined&&!(body instanceof FormData))headers['Content-Type']='application/json';
 return fetch(base+path,{method,headers,credentials:'include',cache:'no-store',body:body===undefined?undefined:body instanceof FormData?body:JSON.stringify(body)});
}
async function decode<T>(r:Response):Promise<T>{
 if(!r.ok){const data=await r.json().catch(()=>({}));throw new ApiError(r.status,Array.isArray(data.message)?data.message.join(' · '):data.message||('Error '+r.status));}
 return r.json() as Promise<T>;
}
let refreshing:Promise<void>|null=null;
let generation=0;
async function renew(observed:number){
 if(observed!==generation)return;
 if(!refreshing)refreshing=(async()=>{await decode(await raw('/auth/refresh','POST',{}));generation++;})().finally(()=>{refreshing=null;});
 return refreshing;
}
export async function api<T=Row>(path:string,method='GET',body?:unknown,protectedRequest=false):Promise<T>{
 const observed=generation;let r=await raw(path,method,body);
 if(r.status===401&&protectedRequest&&method==='GET'){await renew(observed);r=await raw(path,method,body);}
 return decode<T>(r);
}
export async function download(id:string){const observed=generation;let r=await raw('/members/documents/'+encodeURIComponent(id)+'/download');if(r.status===401){await renew(observed);r=await raw('/members/documents/'+encodeURIComponent(id)+'/download');}if(!r.ok)throw new ApiError(r.status,'Documento no disponible');const url=URL.createObjectURL(await r.blob());const a=document.createElement('a');a.href=url;a.download='documento.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
