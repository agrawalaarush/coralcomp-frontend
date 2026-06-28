import dynamic from "next/dynamic";

const Globe = dynamic(
  () => import("@/components/Globe"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="h-screen w-screen">
      <Globe />
    </main>
  );
}