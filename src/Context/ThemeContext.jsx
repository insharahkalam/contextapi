import { createContext, useState } from "react";
export const themeCon = createContext()


const ThemeContext = ({ children }) => {
    // console.log(children);

    const [theme, setTheme] = useState('dark')

    const toggle = () => {
        setTheme((prev) => prev === 'dark' ? 'light' : 'dark')
    }
    return (
        <>
            <themeCon.Provider value={{ theme, toggle }}>
                {children}
            </themeCon.Provider>
        </>
    )   
}

export default ThemeContext