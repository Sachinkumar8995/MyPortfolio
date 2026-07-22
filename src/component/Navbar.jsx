import React, { useEffect, useState, useRef } from 'react'
import OverlayMenu from './OverlayMenu'
import Logo from '../assets/slogo.png'
import { TfiMenu } from "react-icons/tfi";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const [forceVisible, setForceVisible] = useState(false);

    const lastScrollY = useRef(0);
    const timerId = useRef(null);

    useEffect(() => {
        const homeSection = document.querySelector('#home');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting){
                    setForceVisible(entry.isIntersecting);
                    setVisible(true);
                }else{
                    setForceVisible(false);
                }
            },
            { threshold: 0.1 }
        );
        if(homeSection){
            observer.observe(homeSection);
        }
        return () => {
            if(homeSection){
                observer.unobserve(homeSection);
            }
        }  
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if(forceVisible){
                setVisible(true);
                return;
            }
            if (currentScrollY > lastScrollY.current) {
                setVisible(false);
            } else {
                setVisible(true);
            }
            lastScrollY.current = currentScrollY;
            
            if(timerId.current){
                clearTimeout(timerId.current);
            }
            timerId.current = setTimeout(() => {
                setVisible(false);
            }, 3000);
            lastScrollY.current = currentScrollY;
        };
        window.addEventListener('scroll', handleScroll, {passive: true});    
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if(timerId.current){
                clearTimeout(timerId.current);
            }
        }
    }, [forceVisible]);


    return (
        <div className=''>
            <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}>
                <div className='flex items-center space-x-2'>
                    <img src={Logo} alt="Logo" className='w-10 h-10' />
                    <div className='text-2xl font-bold text-white hidden sm:block'>Sachin</div>
                </div>
                <div>
                </div>
                <div className='flex justify-center items-center gap-3'>
                    <div>
                        <a href="#contact" 
                        className='bg-gradient-to-r from-pink-500 to-blue-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:opacity-90 transition-opacity duration-300'
                        >Reach Out</a>
                    </div>
                    <div>
                        <button onClick={() => setMenuOpen(true)} className='text-white text-3xl focus:outline-none '>
                            <TfiMenu />
                        </button>

                    </div>
                </div>
            </nav>
            <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        </div>
    )
}

export default Navbar
