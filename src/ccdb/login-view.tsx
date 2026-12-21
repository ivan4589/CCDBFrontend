import { authPath,returnPath } from './return-path';
import { useState } from 'react';
import type { FormEvent,ReactNode } from 'react';
import { Link,useLocation } from 'react-router-dom';
import { ArrowLeft,Mail,Lock,Eye,EyeOff,LogIn,ShieldCheck,KeyRound,Globe,Info } from 'lucide-react';
import { Brand } from './brand';
import { ThemeControl } from './theme';
import { media } from './media';
import './login-view.css';

export function LoginView({children,challenge=false,registration=false}:{children:ReactNode;challenge?:boolean;registration?:boolean}){
 const [missing,setMissing]=useState(false);const target=returnPath(useLocation().search);
 return <main className={registration?"ccdb-login ccdb-registration":"ccdb-login"}>
 <aside className="login-institution">
 <img className="login-watermark" src={media.logo} alt="" aria-hidden="true" onError={e=>{e.currentTarget.hidden=true;}}/>
 <div className="login-brand"><Brand/><div><strong>CENTRO CULTURAL DON BOSCO</strong><small>Bolivia · Sistema Web Integral</small></div></div>
 <div className="login-message">{!missing&&<img className="login-illustration" src={media.login} alt="Centro Cultural Don Bosco" onError={()=>setMissing(true)}/>}<h1>Un espacio para crecer y servir</h1><p className="slogan">Más que un servicio, una Familia</p><p>Accede a tus cursos, convocatorias de voluntariado y gestión institucional en un entorno seguro y diseñado para nuestra comunidad.</p><ul><li><ShieldCheck size={18} aria-hidden="true"/> Sesión protegida y control de acceso por roles</li><li><KeyRound size={18} aria-hidden="true"/> Verificación en dos pasos compatible con Google Authenticator</li></ul></div>
 <footer className="login-institution-footer"><span>© {new Date().getFullYear()} Centro Cultural Don Bosco</span><span>Bolivia</span></footer>
 </aside>
 <section className="login-main"><div className="login-wrap"><div className="login-toolbar"><Link to="/"><ArrowLeft size={17}/> Volver al inicio</Link><ThemeControl/></div><section className="login-card" aria-labelledby="login-heading"><header><h2 id="login-heading">{registration?'Crea tu cuenta':challenge?'Verificación en dos pasos':'Bienvenido de nuevo'}</h2><p>{registration?'Completa tus datos para formar parte de nuestra comunidad.':challenge?'Introduce tu código de autenticación para continuar.':'Ingresa tus credenciales para acceder al portal del CCDB.'}</p></header>{children}{!challenge&&<footer className="login-register">{registration?<>¿Ya tienes una cuenta? <Link to={authPath("/login",target)}>Iniciar sesión</Link></>:<>¿Aún no tienes cuenta? <Link to={authPath("/registro",target)}>Crear cuenta</Link></>}</footer>}</section></div></section>
 </main>;
}
type Credentials={correo:string;contrasena:string;recordar:boolean};
export function LoginForm({onSubmit}:{onSubmit:(v:Credentials)=>Promise<void>}){
 const target=returnPath(useLocation().search);
 const [correo,setCorreo]=useState(''),[contrasena,setContrasena]=useState(''),[recordar,setRecordar]=useState(false),[visible,setVisible]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;setBusy(true);setError('');try{await onSubmit({correo,contrasena,recordar});}catch(e){setError(e instanceof Error?e.message:'No se pudo iniciar sesión.');}finally{setBusy(false);}}
 return <form className="login-form" onSubmit={send}><div className="login-field"><label htmlFor="login-email">Correo electrónico <span>*</span></label><div className="login-input"><Mail size={17} aria-hidden="true"/><input id="login-email" name="correo" type="email" autoComplete="email" placeholder="nombre@ccdb.org.bo" required value={correo} onChange={e=>setCorreo(e.target.value)}/></div></div><div className="login-field"><label htmlFor="login-password">Contraseña <span>*</span></label><div className="login-input"><Lock size={17} aria-hidden="true"/><input id="login-password" name="contrasena" type={visible?'text':'password'} autoComplete="current-password" placeholder="Ingresa tu contraseña" required value={contrasena} onChange={e=>setContrasena(e.target.value)}/><button className="login-eye" type="button" aria-label={visible?'Ocultar contraseña':'Mostrar contraseña'} aria-pressed={visible} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></div><div className="login-options"><label className="check"><input type="checkbox" checked={recordar} onChange={e=>setRecordar(e.target.checked)}/>Recordar sesión</label><Link to={authPath("/recuperar",target)}>¿Olvidaste tu contraseña?</Link></div>{error&&<p className="alert error" role="alert">{error}</p>}<button className="login-submit" disabled={busy} type="submit"><LogIn size={18}/>{busy?'Ingresando…':'Iniciar sesión'}</button></form>;
}
export function LoginGoogle({onStart}:{onStart:()=>void}){const enabled=!!import.meta.env.VITE_GOOGLE_CLIENT_ID;return <><div className="login-separator"><span>o continúa con</span></div><div className="login-google"><button className="secondary" type="button" disabled={!enabled} onClick={onStart}><Globe size={17}/> Continuar con Google</button><div id="google-button"/>{!enabled&&<div className="alert login-google-info" role="status"><Info size={17}/> <span>Acceso con Google OAuth pendiente de configuración institucional.</span></div>}</div></>;}
