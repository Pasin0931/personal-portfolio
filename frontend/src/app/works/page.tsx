import type { Metadata } from "next"

import Works from "@/components/works"

export const metadata: Metadata = { title: "Works" }

export default function WorksPage() {
    return <Works />
}
