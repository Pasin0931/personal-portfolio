import type { Metadata } from "next"

import AboutMe from "@/components/aboutme"

export const metadata: Metadata = { title: "About me" }

export default function AboutMePage() {
    return <AboutMe />
}
