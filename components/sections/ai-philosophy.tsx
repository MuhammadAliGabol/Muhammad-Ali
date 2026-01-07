import { Section, SectionHeader } from "@/components/section-wrapper";

export function AIPhilosophy() {
    return (
        <Section id="ai-philosophy" className="bg-zinc-950/50">
            <SectionHeader title="My Approach to AI" />
            <div className="mx-auto max-w-3xl space-y-6 text-center">
                <p className="text-lg text-muted-foreground">
                    I use AI tools to accelerate development and explore solutions
                    faster—but every line of code is reviewed, tested, and refined by me.
                </p>
                <div className="grid gap-6 pt-4 text-left md:grid-cols-3">
                    <div className="rounded-lg border border-border/50 bg-card/30 p-5">
                        <h3 className="mb-2 font-semibold">AI as an Assistant</h3>
                        <p className="text-sm text-muted-foreground">
                            AI handles boilerplate and suggestions. I make the architectural
                            decisions.
                        </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-card/30 p-5">
                        <h3 className="mb-2 font-semibold">Human Quality Control</h3>
                        <p className="text-sm text-muted-foreground">
                            Every AI-generated snippet is reviewed, refactored, and tested
                            before shipping.
                        </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-card/30 p-5">
                        <h3 className="mb-2 font-semibold">Maintainable Code First</h3>
                        <p className="text-sm text-muted-foreground">
                            Speed is useless if the codebase becomes unmaintainable. Clarity
                            always wins.
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
