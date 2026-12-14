"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Award, FolderKanban, House, UserRound } from "lucide-react"

import { cn } from "@/lib/utils"

const items = [
    { label: "Home", icon: House, href: "/" },
    { label: "Works", icon: FolderKanban, href: "/works" },
    { label: "Certificates", icon: Award, href: "/certificates" },
    { label: "About me", icon: UserRound, href: "/aboutme" },
]

// Site name left, links right. Phones only get the links, with the icon on top.
export default function Navbar() {
    const pathname = usePathname()

    return (
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-sidebar p-2 text-sidebar-foreground md:h-16 md:px-9">
            <Link
                href="/"
                className="hidden rounded-md font-heading text-xl font-semibold tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-ring md:block"
            >
                Pasin&apos;s <span className="text-brand">Website</span>
            </Link>

            <nav aria-label="Main" className="grid w-full grid-cols-4 gap-1 md:flex md:w-auto md:gap-2">
                {items.map(({ label, icon: Icon, href }) => {
                    const active = pathname === href
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                                "flex flex-col items-center gap-1 rounded-md px-1 py-1.5 text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-ring md:flex-row md:gap-2 md:px-3 md:py-2 md:text-base",
                                active && "bg-sidebar-accent text-sidebar-foreground"
                            )}
                        >
                            <Icon aria-hidden className={cn("size-4", active && "text-brand")} />
                            {label}
                        </Link>
                    )
                })}
            </nav>
        </header>
    )
}
