import Image from "next/image"

import { Chips } from "@/components/block"
import ProjectGrid from "@/components/project-grid"
import { Card } from "@/components/ui/card"
import { experiences, hardware_projects, software_projects } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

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
