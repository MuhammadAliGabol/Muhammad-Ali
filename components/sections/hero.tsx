import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative flex min-h-[90vh] items-center py-20">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-900 via-background to-background" />
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                    <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                        I build web and mobile apps that{" "}
                        <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                            actually work
                        </span>
                    </h1>
                    <p className="mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
                        Senior full-stack JavaScript engineer helping startups and
                        businesses launch products that are fast, reliable, and built to
                        last.
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                            Book a Free 15-Minute Call
                        </Button>
                        <Button size="lg" variant="outline">
                            Get a Project Estimate
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
