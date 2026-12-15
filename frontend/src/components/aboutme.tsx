import Image from "next/image"

import Block, { Chips } from "@/components/block"
import { Card } from "@/components/ui/card"

const focus = ["ROS 2", "Computer Vision", "AI & Machine Learning", "Data Science", "Full-Stack Development"]

export default function AboutMe() {
    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold text-brand">About me</h1>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <Card className="gap-5 p-6 text-base leading-relaxed text-muted-foreground md:p-8 [&_strong]:font-medium [&_strong]:text-foreground">
                    <p className="text-lg text-foreground">
                        Hello! I&apos;m <span className="font-semibold text-brand">Pluem</span>, a second-year
                        Software and Knowledge Engineering student at Kasetsart University with a strong passion
                        for robotics, artificial intelligence, machine learning, electronics, hardware, and
                        software development.
                    </p>
                    <p>
                        Over the past several years, I have continuously expanded my skills in <strong>CAD
                        design, hardware development, and electronics</strong> while contributing to numerous
                        robotics and innovation projects. These experiences have helped me strengthen my
                        technical expertise, problem-solving ability, teamwork, and communication skills.
                    </p>
                    <p>
                        I was also a co-founder and member of my high school&apos;s robotics
                        club, <strong>Return to Monkey</strong>, where I worked as part of the Hardware and
                        Technical team. Together, we designed, built, and competed with robots in various
                        competitions while developing practical engineering solutions.
                    </p>
                    <p>
                        Outside of academics, I enjoy building personal projects, experimenting with new
                        technologies, and continuously learning to broaden my knowledge and stay up to date with
                        the latest trends in technology.
                    </p>
                </Card>

                {/* On desktop the photo takes the leftover height, so both columns end on the same line */}
                <div className="grid gap-5 sm:grid-cols-2 lg:flex lg:flex-col">
                    <Card className="gap-0 py-0 lg:flex-1">
                        <div className="relative aspect-square lg:aspect-auto lg:min-h-56 lg:flex-1">
                            <Image
                                src="/ite_x/itex.jpg"
                                alt="Pasin with the gold medal and certificate in Kuala Lumpur"
                                fill
                                loading="eager"
                                sizes="(min-width: 1024px) 320px, 100vw"
                                className="object-cover object-[50%_65%]"
                            />
                        </div>
                        <p className="border-t border-border px-4 py-3 text-muted-foreground">ITEX 2024, Kuala Lumpur</p>
                    </Card>
                    <Block title="Currently focusing on">
                        <Chips items={focus} />
                    </Block>
                </div>
            </div>

            <a
                href="/fibo_portfolio.pdf"
                download
                className="w-fit rounded-md border border-border bg-card px-4 py-2 font-medium text-brand hover:bg-muted"
            >
                My highschool portfolio (PDF)
            </a>
        </div>
    )
}
