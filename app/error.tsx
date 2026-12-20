"use client";

import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="app">
      <NavBar />
      <main className="page">
        <section className="state-page" role="alert">
          <h1 className="state-title">Terjadi kesalahan</h1>
          <p className="state-text">
            Halaman gagal dimuat. Coba lagi, atau kembali ke beranda jika masalah berlanjut.
          </p>
          <div className="state-actions">
            <button type="button" className="btn btn-primary" onClick={reset}>
              Coba lagi
            </button>
            <Link href="/" className="btn btn-secondary">
              Ke beranda
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
