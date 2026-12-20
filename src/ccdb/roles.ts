const names:Record<string,string>={SUPER_ADMIN:'Superadministrador',ADMIN:'Administrador',AREA_MANAGER:'Encargado de área',VOLUNTEER:'Voluntario / miembro',EXTERNAL_USER:'Usuario externo',INSTITUTION_REP:'Representante institucional'};
export function roleNames(roles:readonly string[]|undefined){return [...new Set(roles??[])].map(code=>names[code]??code);}
