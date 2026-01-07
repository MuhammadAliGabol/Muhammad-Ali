import { Section } from "@/components/section-wrapper";

export function About() {
    return (
        <Section id="about">
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
                    About Me
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                    <p>
                        I&apos;m a senior full-stack JavaScript developer with experience
                        building products for startups and established businesses alike.
                    </p>
                    <p>
                        I care about shipping software that works—not just today, but years
                        from now. That means clean code, clear documentation, and honest
                        communication throughout every project.
                    </p>
                    <p>
                        No vanity metrics. No buzzwords. Just reliable engineering and a
                        commitment to getting things done.
                    </p>
                </div>
            </div>
        </Section>
    );
}
