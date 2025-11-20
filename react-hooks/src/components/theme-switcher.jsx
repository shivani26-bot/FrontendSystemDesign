import React, { useContext } from 'react'
import ThemeContext from './theme-context'

export const ThemeSwitcher = () => {
 const {isDarkMode,toggleTheme }  = useContext(ThemeContext)

  return (
    <button onClick={toggleTheme}>Switch to {isDarkMode?"Light":"Dark"} mode</button>
  )
}
