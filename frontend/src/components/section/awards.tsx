"use client"

import { useCallback, useState } from "react"
import Image from "next/image"
import { CalendarDays, MapPin, Medal } from "lucide-react"

import { SectionTitle } from "@/components/block"
import Lightbox from "@/components/lightbox"
import StageSwitch from "@/components/stage-switch"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { awards, MEDAL_COLORS, type Stage } from "@/lib/portfolio"

export default function AwardsSection() {
    const [stage, setStage] = useState<Stage>("College")
    const [picture, setPicture] = useState<{ src: string; alt: string } | null>(null)
    const close = useCallback(() => setPicture(null), [])

    return (
        <section id="awards" className="mt-4 flex scroll-mt-20 flex-col gap-5">
            <SectionTitle title="Awards" count={awards.length}>
                <StageSwitch label="Show awards from" items={awards} stage={stage} onChange={setStage} />
            </SectionTitle>

            {awards.filter((award) => award.stage === stage).map((award) => (
                <Card key={award.id} className="relative gap-6 p-5 pb-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <p className="flex items-center gap-1.5 font-semibold" style={{ color: MEDAL_COLORS[award.medal] }}>
                                <Medal aria-hidden className="size-4 shrink-0" />
                                {award.awa}
                            </p>
                            <Badge variant="outline">{award.level}</Badge>
                        </div>

                        <h3 className="mt-2 text-lg leading-snug font-semibold text-balance">{award.project_name}</h3>
                        <p className="mt-1">{award.competition}</p>
                        <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{award.content}</p>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <CalendarDays aria-hidden className="size-3.5 shrink-0" />
                                <span className="font-mono">{award.date}</span>
                            </span>
                            {award.location && (
                                <span className="flex items-center gap-1.5">
                                    <MapPin aria-hidden className="size-3.5 shrink-0" />
                                    {award.location}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="grid shrink-0 grid-cols-3 gap-3">
                        {award.pics.map((src, index) => {
                            const alt = `${award.project_name}, picture ${index + 1}`
                            return (
                                <button
                                    key={src}
                                    type="button"
                                    aria-label={`Enlarge ${alt}`}
                                    onClick={() => setPicture({ src, alt })}
                                    className="relative h-36 cursor-pointer overflow-hidden rounded-lg ring-1 ring-foreground/10 transition outline-none hover:ring-2 hover:ring-foreground/40 focus-visible:ring-2 focus-visible:ring-brand lg:w-28"
                                >
                                    <Image src={src} alt="" fill sizes="(min-width: 1024px) 224px, 33vw" className="object-cover" />
                                </button>
                            )
                        })}
                    </div>

                    <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-1"
                        style={{ backgroundColor: MEDAL_COLORS[award.medal] }}
                    />
                </Card>
            ))}

            <Lightbox picture={picture} onClose={close} />
        </section>
    )
}
