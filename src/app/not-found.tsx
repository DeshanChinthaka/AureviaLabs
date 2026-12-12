import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="glow-navy pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2" />
      <div className="container-site relative text-center">
        <LogoMark className="text-gold mx-auto h-14 w-14" />
        <p className="display text-gold mt-8 text-[120px] leading-none md:text-[200px]">404</p>
        <h1 className="display text-fg mt-4 text-4xl md:text-6xl">
          This page took a different path.
        </h1>
        <p className="text-muted mx-auto mt-4 max-w-md text-lg">
          The link may be old or mistyped. Everything we have built is one click away.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">
            <ArrowLeft className="h-5 w-5" /> Back home
          </Button>
          <Button href="/#work" variant="outline" size="lg">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}
