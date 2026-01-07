import { Hero } from "@/components/sections/hero";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { AIPhilosophy } from "@/components/sections/ai-philosophy";
import { About } from "@/components/sections/about";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Services />
      <TechStack />
      <AIPhilosophy />
      <About />
      <FinalCTA />
    </main>
  );
}
