interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export function Section({ children, className = "", id }: SectionProps) {
    return (
        <section id={id} className={`py-20 md:py-28 ${className}`}>
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
        </section>
    );
}

export function SectionHeader({
    title,
    subtitle,
    className = "",
}: {
    title: string;
    subtitle?: string;
    className?: string;
}) {
    return (
        <div className={`mb-12 text-center ${className}`}>
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
