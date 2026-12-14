import Image from "next/image"
import { CodeXml, ExternalLink } from "lucide-react"

import { Chips, SectionTitle } from "@/components/block"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { experiences, hardware_projects, software_projects, type Project } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

function ProjectGrid({ id, title, projects }: { id: string; title: string; projects: Project[] }) {
    return (
        <section id={id} className="mt-4 flex scroll-mt-20 flex-col gap-5">
            <SectionTitle title={title} count={projects.length} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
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
                            <div className="mt-auto flex gap-2">
                                <Button asChild variant="outline" size="sm">
                                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
                                        <CodeXml data-icon="inline-start" aria-hidden />
                                        GitHub
                                    </a>
                                </Button>
                                {project.live && (
                                    <Button asChild size="sm">
                                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live site of ${project.title}`}>
                                            <ExternalLink data-icon="inline-start" aria-hidden />
                                            Live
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

export default function Works() {
    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold text-brand">Work History</h1>

            <ol className="ml-1.5 flex flex-col gap-5 border-l border-border">
                {experiences.map((work) => (
                    <li key={work.id} className="relative pl-6">
                        {/* Green dot: still working there */}
                        <span
                            aria-hidden
                            className={cn(
                                "absolute top-6 -left-[6.5px] size-3 rounded-full ring-4 ring-background",
                                work.current ? "bg-brand" : "bg-muted-foreground"
                            )}
                        />
                        <Card className="gap-4 p-5">
                            <div className="flex items-center gap-4">
                                <Image src={work.logo} alt="" width={56} height={56} className="size-14 shrink-0 rounded-lg object-cover" />
                                <div className="min-w-0">
                                    <h2 className="text-lg leading-snug font-semibold">{work.title}</h2>
                                    <p>{work.role}</p>
                                    <p className={cn("mt-0.5 font-mono text-xs", work.current ? "text-brand" : "text-muted-foreground")}>
                                        {work.period}
                                    </p>
                                </div>
                            </div>
                            <p className="max-w-[75ch] leading-relaxed text-muted-foreground">{work.content}</p>
                            {work.contributions.length > 0 && (
                                <div>
                                    <p className="mb-2 text-xs text-muted-foreground">Contributed to</p>
                                    <Chips items={work.contributions} />
                                </div>
                            )}
                        </Card>
                    </li>
                ))}
            </ol>

            <ProjectGrid id="hardware" title="Hardware Projects" projects={hardware_projects} />
            <ProjectGrid id="software" title="Software Projects" projects={software_projects} />
        </div>
    )
}
