import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { User,Calendar,Phone,Mail,Lock,Eye,EyeOff,UserPlus,Info } from 'lucide-react';

type RegistrationData={nombres:string;apellidos:string;fechaNacimiento:string;celular:string;correo:string;contrasena:string;aceptaPrivacidad:boolean};
const initial:RegistrationData={nombres:'',apellidos:'',fechaNacimiento:'',celular:'',correo:'',contrasena:'',aceptaPrivacidad:false};
function birthLimit(){const d=new Date();d.setUTCFullYear(d.getUTCFullYear()-13);return d.toISOString().slice(0,10);}
function Field({id,label,icon,children,wide=false}:{id:string;label:string;icon:ReactNode;children:ReactNode;wide?:boolean}){
 return <div className={'login-field'+(wide?' registration-wide':'')}><label htmlFor={id}>{label} <span>*</span></label><div className="login-input">{icon}{children}</div></div>;
}
export function RegisterForm({google=false,onSubmit,onCancelGoogle}:{google?:boolean;onSubmit:(data:RegistrationData)=>Promise<void>;onCancelGoogle?:()=>void}){
 const [data,setData]=useState(initial),[confirm,setConfirm]=useState(''),[show,setShow]=useState(false),[showConfirm,setShowConfirm]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const set=(key:keyof RegistrationData,value:string|boolean)=>setData(old=>({...old,[key]:value}));
 const validPassword=data.contrasena.length>=12&&data.contrasena.length<=128;
 const matching=confirm.length>0&&confirm===data.contrasena;
 async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;setError('');
 const clean={...data,nombres:data.nombres.trim(),apellidos:data.apellidos.trim(),celular:data.celular.trim(),correo:data.correo.trim()};
 if(!clean.nombres||!clean.apellidos||clean.celular.length<5){setError('Completa los nombres, apellidos y celular correctamente.');return;}
 if(!clean.fechaNacimiento||clean.fechaNacimiento>birthLimit()){setError('Debes tener al menos 13 años para crear una cuenta.');return;}
 if(!clean.aceptaPrivacidad){setError('Debes aceptar la política de privacidad.');return;}
 if(!google&&(!validPassword||!matching)){setError('Revisa la longitud de la contraseña y su confirmación.');return;}
 setBusy(true);try{await onSubmit(clean);}catch(e){setError(e instanceof Error?e.message:'No se pudo completar el registro.');}finally{setBusy(false);}}
 return <form className="login-form registration-form" onSubmit={send}>
 {google&&<p className="alert" role="status">Completa los datos personales de tu cuenta de Google.</p>}
 <div className="registration-grid">
 <Field id="reg-nombres" label="Nombres" icon={<User size={17}/>}><input id="reg-nombres" name="nombres" autoComplete="given-name" placeholder="Tus nombres" required maxLength={120} value={data.nombres} onChange={e=>set('nombres',e.target.value)}/></Field>
 <Field id="reg-apellidos" label="Apellidos" icon={<User size={17}/>}><input id="reg-apellidos" name="apellidos" autoComplete="family-name" placeholder="Tus apellidos" required maxLength={120} value={data.apellidos} onChange={e=>set('apellidos',e.target.value)}/></Field>
 <Field id="reg-fecha" label="Fecha de nacimiento" icon={<Calendar size={17}/>}><input id="reg-fecha" name="fechaNacimiento" type="date" autoComplete="bday" required max={birthLimit()} value={data.fechaNacimiento} onChange={e=>set('fechaNacimiento',e.target.value)}/></Field>
 <Field id="reg-celular" label="Celular / WhatsApp" icon={<Phone size={17}/>}><input id="reg-celular" name="celular" type="tel" autoComplete="tel" placeholder="Ej. 71234567" required minLength={5} maxLength={30} value={data.celular} onChange={e=>set('celular',e.target.value)}/></Field>
 {!google&&<><Field id="reg-correo" label="Correo electrónico" wide icon={<Mail size={17}/>}><input id="reg-correo" name="correo" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" required maxLength={254} value={data.correo} onChange={e=>set('correo',e.target.value)}/></Field>
 <Field id="reg-password" label="Contraseña" icon={<Lock size={17}/>}><input className="registration-password" id="reg-password" name="contrasena" type={show?'text':'password'} autoComplete="new-password" required minLength={12} maxLength={128} aria-describedby="reg-password-hint" value={data.contrasena} onChange={e=>set('contrasena',e.target.value)} placeholder="Mínimo 12 caracteres"/><button type="button" className="login-eye" aria-label={show?'Ocultar contraseña':'Mostrar contraseña'} aria-pressed={show} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></Field>
 <Field id="reg-confirm" label="Confirmar contraseña" icon={<Lock size={17}/>}><input className="registration-password" id="reg-confirm" type={showConfirm?'text':'password'} autoComplete="new-password" required minLength={12} maxLength={128} aria-describedby="reg-password-hint" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Repite la contraseña"/><button type="button" className="login-eye" aria-label={showConfirm?'Ocultar confirmación':'Mostrar confirmación'} aria-pressed={showConfirm} onClick={()=>setShowConfirm(!showConfirm)}>{showConfirm?<EyeOff size={18}/>:<Eye size={18}/>}</button></Field>
 <div id="reg-password-hint" className="registration-wide registration-hints" aria-live="polite"><span className={validPassword?'is-valid':''}>{validPassword?'✓':'○'} Entre 12 y 128 caracteres</span><span className={matching?'is-valid':''}>{matching?'✓':'○'} Las contraseñas coinciden</span></div></>}
 </div>
 <div className="registration-age"><Info size={18} aria-hidden="true"/><p>Edad mínima: 13 años. Los menores de edad necesitarán autorización de su tutor cuando corresponda para inscribirse en actividades.</p></div>
 <label className="check registration-consent"><input type="checkbox" required checked={data.aceptaPrivacidad} onChange={e=>set('aceptaPrivacidad',e.target.checked)}/><span>Acepto la <Link to="/privacidad" target="_blank" rel="noopener noreferrer">política de privacidad de desarrollo</Link>.</span></label>
 {error&&<p className="alert error" role="alert">{error}</p>}
 <button type="submit" className="login-submit" disabled={busy}><UserPlus size={18}/>{busy?'Creando cuenta…':google?'Completar registro':'Crear cuenta'}</button>
 {google&&<button type="button" className="secondary" disabled={busy} onClick={onCancelGoogle}>Volver al registro con correo</button>}
 </form>;
}
