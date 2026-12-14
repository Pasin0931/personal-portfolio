import AwardsSection from "@/components/section/awards"
import HeroSection from "@/components/section/hero"
import SkillsSection from "@/components/section/skills"
import StatsSection from "@/components/section/stats"

export default function Home() {
    return (
        <div className="flex flex-col gap-6">
            <HeroSection />
            <StatsSection />
            <SkillsSection />
            <AwardsSection />
        </div>
    )
}
