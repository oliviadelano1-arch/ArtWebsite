'use client'

import Image from 'next/image'
import Link from 'next/link'
import Balancer from 'react-wrap-balancer'
import { Button } from '../button'
import artistPic from '../public/artist-portrait.jpg' // Replace with your artist/studio image

interface AboutSectionProps {
    artistName?: string
}

export default function AboutSection({
    artistName = 'the studio',
}: AboutSectionProps) {
    return (
        <section
            id="about"
            className="bg-background relative isolate w-full overflow-hidden py-16 sm:py-24"
        >
            <div className="mx-auto max-w-6xl px-6">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                 

                    {/* Artist Story & Philosophy */}
                    <div className="flex flex-col items-start gap-6 lg:col-span-12">
                        <span className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
                            About the Artist
                        </span>

                        <h2 className="text-foreground font-serif text-3xl font-normal tracking-tight text-balance sm:text-4xl md:text-5xl">
                            <Balancer>
                                Crafting sustainable pieces meant for every day life
                            </Balancer>
                        </h2>

                        <div className="text-muted-foreground flex max-w-fit flex-col gap-4 text-sm leading-relaxed sm:text-base text-pretty">
                            <p>
                              Olivia Delano is a Louisville-based artist whose watercolor and oil paintings explore human connection with nature and environmental mindfulness. Her work highlights how nature, from plants and animals to entire ecosystems, serves as a vital teacher and examines our shared impact on the world around us.
                            </p>
                            <p>
                              Olivia is both an artist and environmental educator known for blending sustainability with creative arts and community workshops. She has led nature and sustainability craft classes including hands-on creative sessions such as papermaking, making natural paints, and wreath-making. She has also collaborated on mural projects in Louisville, assisting artist Liz Richter on both the HGTV Be Kind Mural commissioned in 2025 and Nulu House of Marigold floral mural in 2026. 
                            </p>
                        </div>

                        {/* Subtle Highlights */}
                        <div className="border-border mt-2 grid w-full grid-cols-3 gap-6 border-t pt-6">
                            <div>
                                <p className="text-foreground font-serif text-xl sm:text-2xl">
                                    100%
                                </p>
                                <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
                                    Handmade in small batches
                                </p>
                            </div>
                            <div>
                                <p className="text-foreground font-serif text-xl sm:text-2xl">
                                    Eco-First
                                </p>
                                <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
                                    Sustainable, low-impact materials
                                </p>
                            </div>
                            <div>
                                <p className="text-foreground font-serif text-xl sm:text-2xl">
                                    One-of-a-Kind
                                </p>
                                <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
                                    Unique textures and finishes
                                </p>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </section>
    )
}