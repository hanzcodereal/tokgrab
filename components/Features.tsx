import Icon, { type IconName } from "./Icon";

interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: "zap",
    title: "Cepat",
    description: "Tempel link dan pilihan unduhan langsung muncul",
  },
  {
    icon: "droplet",
    title: "Tanpa watermark",
    description: "Video HD tanpa logo TikTok",
  },
  {
    icon: "gift",
    title: "Gratis",
    description: "Tanpa daftar dan tanpa biaya",
  },
];

export default function Features() {
  return (
    <section className="group" aria-labelledby="features-title">
      <h2 className="group-title" id="features-title">
        Fitur
      </h2>
      <ul className="list">
        {FEATURES.map((feature) => (
          <li key={feature.title}>
            <div className="row">
              <span className="row-icon">
                <Icon name={feature.icon} />
              </span>
              <div className="row-text">
                <p className="row-title">{feature.title}</p>
                <p className="row-detail">{feature.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
