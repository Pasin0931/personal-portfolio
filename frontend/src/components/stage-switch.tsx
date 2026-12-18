import { Button } from "@/components/ui/button"
import type { Stage } from "@/lib/portfolio"

const STAGES: Stage[] = ["College", "High School"]

// Buttons to switch between college and high school.
export default function StageSwitch({ label, items, stage, onChange }: { label: string; items: { stage: Stage }[]; stage: Stage; onChange: (stage: Stage) => void }) {
    return (
        <div role="group" aria-label={label} className="flex gap-2">
            {STAGES.map((name) => (
                <Button
                    key={name}
                    type="button"
                    size="sm"
                    variant={name === stage ? "default" : "outline"}
                    aria-pressed={name === stage}
                    onClick={() => onChange(name)}
                >
                    {name}
                    <span className="font-mono text-xs opacity-70">{items.filter((item) => item.stage === name).length}</span>
                </Button>
            ))}
        </div>
    )
}
