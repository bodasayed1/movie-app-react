// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";

import { useThemeStore } from "../store/themeStore"

export const useTheme = () => {

    const theme= useThemeStore((state)=> state.theme )
    const toggleTheme= useThemeStore((state)=> state.toggleTheme )
    return{theme,toggleTheme}
}
