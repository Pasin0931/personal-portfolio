import Image from "next/image"
import { Mail, Phone } from "lucide-react"

const link_style = "flex items-center gap-2 rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

export default function FooterSection() {
    return (
        <footer className="mt-6 border-t border-border bg-sidebar text-sm text-muted-foreground">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-5 text-center md:px-9">
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                    <a href="mailto:pasin0931@gmail.com" className={link_style}>
                        <Mail aria-hidden className="size-4" />
                        pasin0931@gmail.com
                    </a>
                    <a href="tel:0948631386" className={link_style}>
                        <Phone aria-hidden className="size-4" />
                        0948631386
                    </a>
                    <a href="https://instagram.com/pasin.mck" target="_blank" rel="noreferrer" className={link_style}>
                        <Image src="/ig.png" alt="Instagram" width={16} height={16} />
                        pasin.mck
                    </a>
                    <a href="https://github.com/Pasin0931" target="_blank" rel="noreferrer" className={link_style}>
                        <Image src="/gh.png" alt="GitHub" width={16} height={16} className="rounded-sm invert" />
                        pasin0931
                    </a>
                </div>
                <p className="text-xs">© 2026 Pasin Makcharoen. All Rights Reserved.</p>
            </div>
        </footer>
    )
}
