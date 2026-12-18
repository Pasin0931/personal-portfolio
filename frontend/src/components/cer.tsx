"use client"

import { useCallback, useState } from "react"
import Image from "next/image"

import Lightbox from "@/components/lightbox"
import StageSwitch from "@/components/stage-switch"
import { Card } from "@/components/ui/card"
import { certificates, type Stage } from "@/lib/portfolio"

export default function Certificates() {
    const [stage, setStage] = useState<Stage>("College")
    const [picture, setPicture] = useState<{ src: string; alt: string } | null>(null)
    const close = useCallback(() => setPicture(null), [])

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <h1 className="text-2xl font-semibold text-brand">Certificates</h1>
                <StageSwitch label="Show certificates from" items={certificates} stage={stage} onChange={setStage} />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.filter((cert) => cert.stage === stage).map((cert, index) => (
                    <button
                        key={cert.id}
                        type="button"
                        onClick={() => setPicture({ src: cert.src, alt: cert.caption })}
                        className="group cursor-pointer rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                        <Card className="h-full gap-0 py-0 transition group-hover:ring-foreground/40">
                            {/* Contain, not cover: many are landscape and would lose their text */}
                            <div className="relative aspect-[4/3] border-b border-border bg-blueprint">
                                <Image
                                    src={cert.src}
                                    alt=""
                                    fill
                                    loading={index < 6 ? "eager" : "lazy"}
                                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                                    className="object-contain p-4"
                                />
                            </div>
                            <p className="p-4 leading-relaxed">{cert.caption}</p>
                        </Card>
                    </button>
                ))}
            </div>

            <Lightbox picture={picture} onClose={close} />
        </div>
    )
}
