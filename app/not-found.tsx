import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center hero-plum grain text-center text-white">
      <div className="relative z-10 px-6">
        <p className="mono opacity-80">404</p>
        <h1 className="display h-xl mt-3">We couldn’t catch that page.</h1>
        <Link href="/" className="btn btn-quartz mt-8">Back to home</Link>
      </div>
    </main>
  );
}
