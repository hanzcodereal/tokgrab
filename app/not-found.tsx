import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="app">
      <NavBar />
      <main className="page">
        <section className="state-page">
          <p className="state-code" aria-hidden="true">
            404
          </p>
          <h1 className="state-title">Halaman tidak ditemukan</h1>
          <p className="state-text">
            Alamat yang kamu buka tidak ada atau sudah dipindahkan. Kembali ke beranda untuk mulai mengunduh.
          </p>
          <Link href="/" className="btn btn-primary">
            Kembali ke beranda
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
