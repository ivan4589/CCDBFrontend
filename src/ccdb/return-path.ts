// Only internal, known application paths may be used after authentication.
export function returnPath(search:string){const v=new URLSearchParams(search).get('returnTo')??'';return /^\/personal\/(?:inscripcion|postulacion)\/[a-z0-9-]+$/.test(v)||v==='/personal'||v==='/panel'?v:'';}
export function authPath(path:string,target:string){return target?path+'?returnTo='+encodeURIComponent(target):path;}
