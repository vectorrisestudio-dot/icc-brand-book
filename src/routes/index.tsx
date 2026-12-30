import { createFileRoute } from "@tanstack/react-router";
import { Deck } from "@/components/deck";
import { Reading } from "@/components/reading";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <h1 className="sr-only">ICC — Brand Book. Istanbul Carsi Carpentry, rebranding 2023.</h1>
      <Reading />
      <Deck />
    </main>
  );
}
