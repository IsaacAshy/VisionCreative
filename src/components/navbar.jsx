import {useState} from "react";

export default function Navbar() {
    const[isOpen, setIsOpen] = useState(false);
    return (
        // absolute makes it float over other elements. z-20 ensures it stays on top
        <nav className="absolute z-20 w-full">
            {/* --- DESKTOP NAV --- */}
            <div className="hidden md:flex justify-between items-center px-6 py-4">
                <ul className="flex gap-6 text-sm text-white font-bold">
                    <li className="hover:text-grey-300 cursor-pointer">SERVICES</li>
                    <li className="hover:text-grey-300 cursor-pointer">SHOWCASE</li>
                    <li className="hover:text-grey-300 cursor-pointer">PRICING</li>
                </ul>



                {/* The centered logo for your brand */}
                <h1 className="text-3xl font-extrabold text-white tracking-wider">VISION CREATIVE</h1>

                {/* Right-side navigation and button */}
                <div className="flex items-center gap-6">
                    <ul className="flex gap-6 text-sm text-white font-bold">
                        <li className="hover:text-grey-300 cursor-pointer">COMMUNITY</li>
                        <li className="hover:text-grey-300 cursor-pointer">LOGIN</li>
                    </ul>
                    <button className="border-2 border-white text-white px-6 py-2 font-bold hover:bg-white hover:text-black transition-colors">
                        GET STARTED
                    </button>
                </div>
            </div>

            {/* --- MOBILE NAV --- */}
            <div className="md:hidden flex justify-between items-center px-6 py-4">
                <h1 className="text-xl font-extrabold text-white tracking-wider">VISION CREATIVE</h1>
                {/* Hamburger Button */}
                <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                    </svg>
                </button>
            </div>

            {/* --- MOBILE MENU OVERLAY --- */}
            <div className={`absolute top-0 left-0 w-full h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-2xl transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Close Button */}
                <button onClick={() => setIsOpen(false)} className="absolute top-4 right-6 text-white">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <a href="#" className="hover:text-gray-400">SERVICES</a>
                <a href="#" className="hover:text-gray-400">SHOWCASE</a>
                <a href="#" className="hover:text-gray-400">PRICING</a>
                <a href="#" className="hover:text-gray-400">COMMUNITY</a>
                <a href="#" className="hover:text-gray-400">LOG IN</a>
                <a href="#" className="border-2 border-white px-8 py-3 font-bold mt-4">GET STARTED</a>
            </div>
        </nav>
    );
}
