import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ExtraCurricular } from "@/components/sections/ExtraCurricular";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col">
            <Hero />
            <About />
            <ExtraCurricular />
            <Achievements />
            <Contact />
        </main>
    );
}
