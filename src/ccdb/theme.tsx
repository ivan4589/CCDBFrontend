import { useEffect } from 'react';
import { ThemeProvider,useTheme } from 'next-themes';
import type { ReactNode } from 'react';
import { Sun,Moon,Monitor } from 'lucide-react';
export function AppearanceProvider({children}:{children:ReactNode}){return <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="ccdb-appearance" enableColorScheme>{children}</ThemeProvider>}
export function ThemeControl(){const {theme,setTheme}=useTheme();const current=theme==='light'||theme==='dark'?theme:'system';const Icon=current==='dark'?Moon:current==='light'?Sun:Monitor;return <label className="theme-control"><Icon size={18} aria-hidden="true"/><select aria-label="Apariencia del sistema" value={current} onChange={e=>setTheme(e.target.value)}><option value="light">Claro</option><option value="dark">Oscuro</option><option value="system">Automático</option></select></label>}
export function ThemeTitle(){const {resolvedTheme}=useTheme();useEffect(()=>{const meta=document.querySelector('meta[name="theme-color"]');meta?.setAttribute('content',resolvedTheme==='dark'?'#101923':'#FAF9F8');},[resolvedTheme]);return null;}
