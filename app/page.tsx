import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SearchForm from "@/components/SearchForm";
import Features from "@/components/Features";
import HowToUse from "@/components/HowToUse";

export default function HomePage() {
  return (
    <div className="app">
      <NavBar />

      <main className="page home">
        <section className="hero">
          <h1 className="display">Simpan video TikTok tanpa watermark</h1>
          <p className="lede">
            Tempel link video atau foto, pilih kualitas, lalu unduh. Audio dan thumbnail juga bisa disimpan.
          </p>
          <SearchForm />
        </section>

        <div className="side">
          <Features />
          <HowToUse />
        </div>
      </main>

      <Footer />
    </div>
  );
}
