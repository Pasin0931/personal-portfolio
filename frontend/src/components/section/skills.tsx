import Block, { Chips } from "@/components/block"
import { skill_groups } from "@/lib/portfolio"

export default function SkillsSection() {
    return (
        <div className="grid gap-5 lg:grid-cols-2">
            {skill_groups.map(({ title, skills }) => (
                <Block key={title} title={title}>
                    <Chips items={skills} />
                </Block>
            ))}
        </div>
    )
}
