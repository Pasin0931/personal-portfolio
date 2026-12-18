"use client"

import { useState } from "react"
import Image from "next/image"
import { CodeXml, ExternalLink } from "lucide-react"

import { SectionTitle } from "@/components/block"
import StageSwitch from "@/components/stage-switch"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Project, Stage } from "@/lib/portfolio"

export default function ProjectGrid({ id, title, projects }: { id: string; title: string; projects: Project[] }) {
    const [stage, setStage] = useState<Stage>("College")
    const shown = projects.filter((project) => project.stage === stage)

    return (
        <section id={id} className="mt-4 flex scroll-mt-20 flex-col gap-5">
            <SectionTitle title={title} count={projects.length}>
                <StageSwitch label={`Show ${title.toLowerCase()} from`} items={projects} stage={stage} onChange={setStage} />
            </SectionTitle>
            {shown.length === 0 && <p className="py-10 text-center text-muted-foreground">No {stage.toLowerCase()} {title.toLowerCase()} here.</p>}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((project) => (
                    <Card key={project.id} className="gap-0 py-0">
                        <div className="relative aspect-video border-b border-border">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <div className="flex flex-1 flex-col gap-4 p-4">
                            <h3 className="text-base leading-snug font-semibold">{project.title}</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">{project.about}</p>
                            {project.note && <p className="text-xs text-muted-foreground italic">Note: {project.note}</p>}
                            <div className="mt-auto flex flex-wrap gap-2">
                                {project.github ? (
                                    <Button asChild variant="outline" size="sm">
                                        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                                            <CodeXml data-icon="inline-start" aria-hidden />
                                            GitHub
                                        </a>
                                    </Button>
                                ) : (
                                    <Button variant="outline" size="sm" disabled>
                                        <CodeXml data-icon="inline-start" aria-hidden />
                                        {project.private_repo ? "Private repo" : "Not pushed"}
                                    </Button>
                                )}
                                {project.live && (
                                    <Button asChild size="sm">
                                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live site of ${project.title}`}>
                                            <ExternalLink data-icon="inline-start" aria-hidden />
                                            Live
                                        </a>
                                    </Button>
                                )}
                                {project.my_version && (
                                    <Button asChild variant="outline" size="sm">
                                        <a href={project.my_version} target="_blank" rel="noreferrer" aria-label={`My version of ${project.title}`}>
                                            <ExternalLink data-icon="inline-start" aria-hidden />
                                            My version
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    )
}
