import Image from "next/image";

export function ReportsPage() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">Reports MFE</h1>
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <p className="text-lg">This is the Reports Micro-Frontend (ISR/SSG)</p>
        <div className="text-sm text-gray-600">
          <p>• Incremental Static Regeneration (ISR)</p>
          <p>• Module Federation Enabled</p>
          <p>• Running on port 3002</p>
        </div>
      </main>
    </div>
  );
}

export default ReportsPage;
