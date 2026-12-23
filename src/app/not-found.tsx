import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col justify-center py-20">
      <p className="eyebrow mb-4">404</p>
      <h1 className="display text-ink">
        This room is
        <br />
        <span className="italic-serif text-violet">empty.</span>
      </h1>
      <p className="lede mt-5 max-w-[42ch]">
        The page you asked for does not exist. Every programme and the community are still here.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-solid">
          <ArrowLeft size={15} /> Back home
        </Link>
        <Link href="/initiatives" className="btn">Browse initiatives</Link>
      </div>
    </section>
  );
}
