import { Section } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
    return (
        <Section className="bg-gradient-to-t from-zinc-900 to-background">
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
                    Ready to build something great?
                </h2>
                <p className="mb-10 text-lg text-muted-foreground">
                    Let&apos;s talk about your project. Book a free discovery call and
                    we&apos;ll figure out if we&apos;re a good fit.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <Button
                        size="lg"
                        className="bg-emerald-600 px-8 hover:bg-emerald-700"
                        asChild
                    >
                        <a href="https://calendly.com/aligabol2002/30min" target="_blank" rel="noopener noreferrer">
                            Book a Free 15-Minute Call
                        </a>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <a href="mailto:aligabol2217@gmail.com">
                            Get a Project Estimate
                        </a>
                    </Button>
                </div>
            </div>
        </Section>
    );
}
