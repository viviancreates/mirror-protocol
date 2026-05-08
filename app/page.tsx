import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-3xl px-6 text-center">
        <h1 className="text-7xl font-light tracking-tight mb-6">
          Mirror
        </h1>

        <p className="text-xl text-neutral-400 mb-10">
          What does technology think you are?
        </p>

        <button className="border border-neutral-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-500">
          Start Reflection Session
        </button>
      </div>
    </main>
  );
}