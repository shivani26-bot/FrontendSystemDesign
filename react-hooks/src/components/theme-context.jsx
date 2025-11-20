import { createContext, useEffect, useState } from "react";


 const ThemeContext= createContext();
export const ThemeProvider=({children})=>{
    const [isDarkMode, setIsDarkMode]= useState(false);
    const toggleTheme=()=> setIsDarkMode((prev)=>!prev);

    useEffect(()=>{
        document.documentElement.setAttribute("data-theme",isDarkMode?"light":"dark")
    },[isDarkMode ])
    return <ThemeContext.Provider value={{isDarkMode,toggleTheme}}>
        {children }
    </ThemeContext.Provider>
}

export default ThemeContext;
// Anything inside { } in JSX means “evaluate this JavaScript”.The value prop will be a JavaScript expression.
// 2nd pair of braces: { isDarkMode, toggleTheme }

// This is a JavaScript object literal.