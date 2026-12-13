import Link from "next/link";
import { Bot, Workflow, ServerCog, Layers } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Reveal } from "../ui/Reveal";

const ICONS = [Bot, Workflow, ServerCog, Layers];

export function ServicesSection() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Reveal key={service.title} delay={(i % 2) * 0.06}>
              <article className="card-glow h-full p-6 transition-colors hover:border-accent/60">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
                  <Icon className="h-5 w-5 text-accent" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-8 flex justify-center">
        <Link href="/contact" className="btn-primary">
          Discuss your project
        </Link>
      </Reveal>
    </div>
  );
}
