export const LANG_KEY = "lang";

/** Script lancé avant l'affichage : langue de la page et retour vers /en si le visiteur l'a choisie. */
export const langInitScript = `try{var p=location.pathname,en=p==="/en"||p.indexOf("/en/")===0;document.documentElement.lang=en?"en":"fr";if(!en&&p==="/"&&localStorage.getItem("${LANG_KEY}")==="en")location.replace("/en"+location.hash)}catch(e){}`;
