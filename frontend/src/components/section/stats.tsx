import Link from "next/link"
import { Award, CodeXml, Cpu, Trophy } from "lucide-react"

import { Card } from "@/components/ui/card"
import { awards, certificates, hardware_projects, software_projects } from "@/lib/portfolio"

const stats = [
    { name: "Awards", count: awards.length, href: "/#awards", icon: Trophy },
    { name: "Certificates", count: certificates.length, href: "/certificates", icon: Award },
    { name: "Hardware projects", count: hardware_projects.length, href: "/works#hardware", icon: Cpu },
    { name: "Software projects", count: software_projects.length, href: "/works#software", icon: CodeXml },
]

export default function StatsSection() {
    return (
        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {stats.map(({ name, count, href, icon: Icon }) => (
                <Link key={name} href={href} className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Card className="h-full flex-row items-center justify-between p-4 transition-colors hover:bg-accent">
                        <div>
                            <p className="text-sm text-muted-foreground">{name}</p>
                            <p className="font-heading text-2xl font-semibold">{count}</p>
                        </div>
                        <Icon aria-hidden className="size-6 shrink-0 text-brand" />
                    </Card>
                </Link>
            ))}
        </div>
    )
}
