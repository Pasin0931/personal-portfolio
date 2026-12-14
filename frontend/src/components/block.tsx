import type { ReactNode } from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Card with a title bar on top
export default function Block({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
    return (
        <Card className={cn("gap-0 py-0", className)}>
            <h2 className="border-b border-border bg-muted px-4 py-2.5 text-sm font-semibold">{title}</h2>
            <div className="flex-1 p-4">{children}</div>
        </Card>
    )
}

export function Chips({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
                <li key={item} className="rounded-md border border-border bg-background/40 px-2.5 py-1 text-sm">
                    {item}
                </li>
            ))}
        </ul>
    )
}

export function SectionTitle({ title, count }: { title: string; count: number }) {
    return (
        <div className="flex items-baseline gap-3 border-b border-border pb-3">
            <h2 className="text-xl font-semibold">{title}</h2>
            <span className="font-mono text-sm text-muted-foreground">{count}</span>
        </div>
    )
}
