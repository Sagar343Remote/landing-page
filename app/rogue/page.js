"use client"

import Image from "next/image"
import { motion } from 'motion/react';

export default function RogueIntroPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-black text-white">
            <section className="relative min-h-screen overflow-hidden">
                <div className="bg-white/20 h-px w-full absolute left-0 top-1/2" />
                <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 overflow-hidden border-y border-white/15 py-3">
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex w-max whitespace-nowrap text-4xl"
                    >
                        <div className="flex shrink-0 gap-8 pr-8">
                            {Array.from({ length:12 }).map((_, index) => (
                                <span key={`a-${index}`} className="flex gap-8">
                                    <span>DPS</span>
                                    <span>*</span>
                                </span>
                            ))}
                        </div>

                        <div className="flex shrink-0 gap-8 pr-8">
                            {Array.from({ length: 12 }).map((_, index) => (
                                <span key={`b-${index}`} className="flex gap-8">
                                    <span>DPS</span>
                                    <span>*</span>
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
                <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2">
                    <div className="absolute inset-0 rotate-[-10deg] overflow-hidden rounded-2xl bg-white">
                        <Image src={'/images/image-avatar.jpg'} alt="" fill sizes="176px" className="object-cover" />
                    </div>
                    <div className="absolute inset-0 rotate-[8deg] overflow-hidden rounded-2xl bg-white">
                        <Image src={'/images/image-confetti.jpg'} alt="" fill sizes="176px" className="object-cover" />
                    </div>
                    <div className="absolute inset-0 overflow-hidden rounded-2xl bg-white">
                        <Image src={'/images/image-thomas.jpg'} alt="" fill sizes="176px" className="object-cover" />
                    </div>
                </div>
            </section>
        </main>
    )
}