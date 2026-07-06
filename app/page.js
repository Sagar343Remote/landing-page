"use client"
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const navContainer={
    hidden:{},
    visible:{
      transition:{
        staggerChildren:0.08,
      }
    }
  }
  const navItem={
    hidden:{
      opacity:0,
      x:-20,
    },
    visible:{
      opacity:1,
      x:0,
    }
  }
  return (
    <header className="relative z-50 bg-white text-black flex h-24 items-center justify-between px-6 md:px-20">
      <Image src={'/images/logo-bookmark.svg'} alt="Bookmark" width={148} height={25} />
      <nav className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-slate-700">
        <a>Features</a>
        <a>Pricing</a>
        <a>Contact</a>
        <button className="rounded-md bg-red-500 px-8 py-3 text-white">Login</button>
      </nav>
      <button className="md:hidden" onClick={() => setIsOpen(true)}>
        <Image src={'/images/icon-hamburger.svg'} alt="Open menu" width={18} height={15} />
      </button>
      <AnimatePresence>
        {isOpen && (<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.25}} className="md:hidden bg-slate-900/95 text-white fixed inset-0 z-50 px-6 py-8">
          <div className="flex items-center justify-between">
            <Image src={'/images/logo-bookmark.svg'} alt="Bookmark" width={148} height={25} />
            <button onClick={() => setIsOpen(false)}>
              <Image src={'/images/icon-close.svg'} alt="close menu" width={16} height={15} />
            </button>
          </div>
          <motion.nav variants={navContainer} initial="hidden" animate="visible" className="mt-10 flex flex-col text-center text-xl uppercase tracking-widest">
            <motion.a variants={navItem} className="border-t border-white/20 py-6">Features</motion.a>
            <motion.a variants={navItem} className="border-t border-white/20 py-6">Pricing</motion.a>
            <motion.a variants={navItem} className="border-t border-white/20 py-6">Login</motion.a>
            <button className="mt-6 rounded-md border-2 border-white py-3 font-bold uppercase tracking-widest">Login</button>
          </motion.nav>
        </motion.div>)}
      </AnimatePresence>
    </header>
  );
}
