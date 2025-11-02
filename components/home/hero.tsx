"use client"

import Balancer from "react-wrap-balancer"
import { NavbarDemo } from "../navbar/navbar"
import IntroBar from "@/app/components/introBar"
import { TypingText } from "../ui/typing-text"
import Waitlist from "./waitlist"
import Pointer from "./pointer"
import { CardIcon } from "../../components/icons/cardIcon"

// ⭐ IMPORT Star + Grid Background
import starsBg from "@/public/asset/images/stars.png"
import gridLines from "@/public/asset/images/grid-lines.png"

export default function Hero(){

    return(
        <section 
            className="py-16 md:py-24 -mt-4 mb-5 relative overflow-hidden"
            style={{
                backgroundImage: `url(${starsBg.src})`,
            }}
        >
            {/* Purple Overlay + Radial Mask + Grid */}
            <div 
                className="absolute inset-0 bg-[rgb(74,32,138)] bg-blend-overlay [mask-image:radial-gradient(50%_50%_at_50%_25%,black,transparent)]"
                style={{
                    backgroundImage: `url(${gridLines.src})`,
                }}
            />

            {/* Content wrapper */}
            <div className="relative">

                {/* Made By Chip */}
                <div className="flex items-center justify-center">
                    <span className="bg-zinc-800 text-neutral-200 px-4 py-2 rounded-full flex items-center space-x-2">
                        <span>Made by</span>
                        <span className="bg-pink-600 text-neutral-200 font-bold px-2 text-md rounded-md">BIT D</span>
                        <span>students</span>
                    </span>
                </div>

                <div className="container relative mt-10">

                    {/* ✅ ONLY KEEPING POINTERS */}
                    <div className="absolute left-60 top-24 hidden lg:block">
                        <Pointer name="Tushar"/>
                    </div>

                    <div className="absolute right-80 top-10 hidden lg:block">
                        <Pointer name="Rounit" color="red"/>
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 -top-12 hidden lg:block">
                        <Pointer name="Raja" color="pink"/>
                    </div>

                    {/* Heading */}
                    <div className="container">
                        <p className="text-center text-4xl font-bold tracking-tighter bg-white bg-[radial-gradient(100%_100%_at_top_left, white, white, rgb(74,32,138), rgb(255,255,255,0.5))] text-transparent bg-clip-text text-white sm:text-5xl md:text-6xl">
                            <TypingText text="Finance made simple." cursor cursorClassName="h-9"/>
                        </p>
                    </div>

                    {/* Sub-text */}
                    <div className="grid grid-col mx-auto w-full max-w-2xl md:max-w-4xl">
                        <Balancer className="text-shinyGray mx-auto mt-3 mb-5 text-center text-sm leading-tight sm:text-lg md:text-[22px] ">
                            Manage your business with <span className="font-mono">FinAI</span> — a
                            modern and powerful platform to manage your business's financial workflow
                        </Balancer>
                        <div className="text-gray-400 mb-2 text-center flex items-center justify-center gap-2">
                            <CardIcon className="inline-block text-lg text-orange-600" />
                            <span>Will be adding payment aggregator soon.</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
