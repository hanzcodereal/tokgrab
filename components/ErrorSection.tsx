import Link from "next/link";

interface Props {
  message: string;
}

export default function ErrorSection({ message }: Props) {
  return (
    <section className="state-page" role="alert">
      <h1 className="state-title">Hasil tidak bisa dimuat</h1>
      <p className="state-text">{message}</p>
      <Link href="/" className="btn btn-primary">
        Kembali ke beranda
      </Link>
    </section>
  );
}
