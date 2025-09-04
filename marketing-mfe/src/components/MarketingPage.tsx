import Image from "next/image";

export function MarketingPage() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">Marketing MFE</h1>
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <p className="text-lg">This is the Marketing Micro-Frontend (SSR)</p>
        <div className="text-sm text-gray-600">
          <p>• Server-Side Rendering (SSR)</p>
          <p>• Module Federation Enabled</p>
          <p>• Running on port 3001</p>
        </div>
      </main>
    </div>
  );
}

export default MarketingPage;
