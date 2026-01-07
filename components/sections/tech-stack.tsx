import { Section, SectionHeader } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";

const techStack = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    Backend: ["Node.js", "Express", "NestJS", "GraphQL", "REST APIs"],
    Mobile: ["React Native", "Expo"],
    Databases: ["PostgreSQL", "MongoDB", "Redis", "Firebase"],
    Tooling: ["Git", "Docker", "CI/CD", "Jest", "Playwright"],
};

export function TechStack() {
    return (
        <Section id="tech-stack">
            <SectionHeader
                title="Tech Stack"
                subtitle="Modern, battle-tested technologies I work with"
            />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(techStack).map(([category, technologies]) => (
                    <div key={category}>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                            {category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {technologies.map((tech) => (
                                <Badge
                                    key={tech}
                                    variant="secondary"
                                    className="bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
                                >
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
