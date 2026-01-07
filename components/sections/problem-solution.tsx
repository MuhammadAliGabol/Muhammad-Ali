import { Section, SectionHeader } from "@/components/section-wrapper";

const problems = [
    {
        problem: "Missed deadlines and endless back-and-forth",
        solution: "Clear communication and realistic timelines from day one",
    },
    {
        problem: "Code that breaks when you try to add features",
        solution: "Clean architecture that scales with your business",
    },
    {
        problem: "Developers who disappear after launch",
        solution: "Long-term partnership with ongoing support",
    },
    {
        problem: "Technical jargon without real explanations",
        solution: "Straightforward updates you can actually understand",
    },
];

export function ProblemSolution() {
    return (
        <Section id="approach">
            <SectionHeader
                title="Building software shouldn't be painful"
                subtitle="Common frustrations I help clients avoid"
            />
            <div className="grid gap-6 md:grid-cols-2">
                {problems.map((item, index) => (
                    <div
                        key={index}
                        className="group rounded-xl border border-border/50 bg-card/50 p-6 transition-colors hover:border-emerald-500/30 hover:bg-card"
                    >
                        <div className="mb-4">
                            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                                The Problem
                            </span>
                            <p className="mt-1 text-lg text-foreground/80">{item.problem}</p>
                        </div>
                        <div>
                            <span className="text-sm font-medium uppercase tracking-wider text-emerald-500">
                                My Approach
                            </span>
                            <p className="mt-1 text-lg font-medium">{item.solution}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
