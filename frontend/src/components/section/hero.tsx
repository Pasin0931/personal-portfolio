import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden rounded-xl border border-border bg-sidebar">
            <div aria-hidden className="absolute inset-0 bg-blueprint mask-l-from-30%" />

            <div className="relative flex flex-col-reverse gap-8 p-6 sm:flex-row sm:items-center sm:justify-between md:p-10">
                <div className="max-w-xl">
                    <h1 className="text-4xl leading-tight font-semibold text-balance lg:text-5xl">Pasin Makcharoen</h1>
                    <p className="mt-3 text-lg font-medium text-brand">
                        Software and Knowledge Engineering, Kasetsart University
                    </p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        I build robots, the electronics inside them, and full-stack web apps.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="px-4">
                            <Link href="/works">
                                View my works
                                <ArrowRight data-icon="inline-end" aria-hidden />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="px-4">
                            <a href="mailto:pasin0931@gmail.com">
                                <Mail data-icon="inline-start" aria-hidden />
                                Email me
                            </a>
                        </Button>
                    </div>
                </div>

                <Image
                    src="/ite_x/itex.jpg"
                    alt="Pasin holding the ITEX 2024 gold medal and certificate in front of the Petronas Towers"
                    width={1108}
                    height={1477}
                    sizes="224px"
                    loading="eager"
                    className="aspect-[3/4] w-40 shrink-0 rounded-xl object-cover ring-1 ring-foreground/15 lg:w-56"
                />
            </div>
        </section>
    )
}
