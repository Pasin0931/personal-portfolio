import type { Metadata } from "next"
import { Chakra_Petch, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"

import Navbar from "@/components/navbar"
import FooterSection from "@/components/section/footer"

// Headings: angular, cut-corner letterforms. Also covers Thai project names.
const chakraPetch = Chakra_Petch({
    variable: "--font-chakra",
    subsets: ["latin", "thai"],
    weight: ["500", "600", "700"],
})

const spaceGrotesk = Space_Grotesk({
    variable: "--font-space-grotesk",
    subsets: ["latin"],
})

// Mono: dates and counters.
const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
})

export const metadata: Metadata = {
    title: { default: "Pasin Makcharoen", template: "%s | Pasin Makcharoen" },
    description: "Portfolio of Pasin Makcharoen, Software and Knowledge Engineering student at Kasetsart University. Robotics, hardware and full-stack projects.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${chakraPetch.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark antialiased`}
        >
            <body className="flex min-h-dvh flex-col">
                <Navbar />
                <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-9">
                    {children}
                </main>
                <FooterSection />
            </body>
        </html>
    )
}
