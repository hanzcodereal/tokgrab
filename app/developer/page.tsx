import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Developer",
};

const DEVELOPER = {
  name: "Hanz Dev Official",
  role: "Developer TokGrab",
  telegramUrl: "https://t.me/hanzdevoffc",
  telegramHandle: "@hanzdevoffc",
  supportUrl: "https://saweria.co/hanzreally",
};

export default function DeveloperPage() {
  return (
    <div className="app">
      <NavBar back={{ href: "/", label: "Beranda" }} />

      <main className="page dev">
        <section className="profile">
          <img
            src="/hanz.jpg"
            alt={`Foto profil ${DEVELOPER.name}`}
            className="profile-photo"
            width={160}
            height={160}
          />
          <h1 className="profile-name">{DEVELOPER.name}</h1>
          <p className="profile-role">{DEVELOPER.role}</p>
          <a
            className="btn btn-primary profile-support"
            href={DEVELOPER.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="coffee" />
            Dukung developer
          </a>
        </section>

        <section className="group" aria-labelledby="contact-title">
          <h2 className="group-title" id="contact-title">
            Kontak dan dukungan
          </h2>
          <ul className="list">
            <li>
              <a
                className="row row-link"
                href={DEVELOPER.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="row-icon">
                  <Icon name="send" />
                </span>
                <div className="row-text">
                  <p className="row-title">Telegram</p>
                  <p className="row-detail">{DEVELOPER.telegramHandle}</p>
                </div>
                <Icon name="chevronRight" className="row-chevron" />
              </a>
            </li>
            <li>
              <a
                className="row row-link"
                href={DEVELOPER.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="row-icon">
                  <Icon name="coffee" />
                </span>
                <div className="row-text">
                  <p className="row-title">Traktir kopi</p>
                  <p className="row-detail">Dukung lewat Saweria</p>
                </div>
                <Icon name="chevronRight" className="row-chevron" />
              </a>
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
