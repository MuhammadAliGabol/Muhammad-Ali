import { Section, SectionHeader } from "@/components/section-wrapper";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const services = [
    {
        title: "Web Applications",
        description:
            "Custom web apps built with React, Next.js, and modern JavaScript. From MVPs to enterprise-scale platforms.",
    },
    {
        title: "Mobile Apps",
        description:
            "Cross-platform mobile applications using React Native. One codebase, native performance on iOS and Android.",
    },
    {
        title: "API Development",
        description:
            "RESTful and GraphQL APIs built with Node.js. Secure, documented, and designed for scale.",
    },
    {
        title: "Database Architecture",
        description:
            "Data modeling and database design. SQL, NoSQL, or hybrid solutions matched to your requirements.",
    },
];

export function Services() {
    return (
        <Section id="services" className="bg-zinc-950/50">
            <SectionHeader
                title="What I Build"
                subtitle="End-to-end development services focused on quality and maintainability"
            />
            <div className="grid gap-6 sm:grid-cols-2">
                {services.map((service, index) => (
                    <Card
                        key={index}
                        className="border-border/50 bg-card/30 transition-colors hover:border-emerald-500/30"
                    >
                        <CardHeader>
                            <CardTitle className="text-xl">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-base">
                                {service.description}
                            </CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
