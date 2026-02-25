import logo from '../assets/logo.png'
import { useContext } from 'react'
import ThemeContext, { themeCon } from '../Context/ThemeContext'
const Navbar = () => {

    const {  toggle } = useContext(themeCon)
   
    return (
        <>
            <nav className='px-10 shadow-lg flex justify-between items-center'>
                <div>
                    <img width={90} src={logo} alt="" />
                </div>
                <div>
                    <ul className='flex justify-between items-center gap-12'>
                        <li className='font-bold text-lg text-orange-500 tracking-wide transition duration-500 cursor-pointer hover:text-red-600'>Home</li>
                        <li className='font-bold text-lg text-orange-500 tracking-wide transition duration-500 cursor-pointer hover:text-red-600'>About</li>
                        <li className='font-bold text-lg text-orange-500 tracking-wide transition duration-500 cursor-pointer hover:text-red-600'>Contact</li>
                        <li className='font-bold text-lg text-orange-500 tracking-wide transition duration-500 cursor-pointer hover:text-red-600'>Service</li>
                    </ul>
                </div>
                <div>
                    <button onClick={toggle} className='font-bold text-lg px-8 py-2.5 border transition duration-500 hover:scale-105 rounded-xl '>Theme</button>
                </div>
            </nav>
        </>
    )
}

export default Navbar