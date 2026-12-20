const STEPS: string[] = [
  "Buka TikTok dan pilih video atau foto yang ingin disimpan",
  "Ketuk Bagikan, lalu pilih Salin Tautan",
  "Tempel link di atas dan ketuk Unduh",
];

export default function HowToUse() {
  return (
    <section className="group" aria-labelledby="steps-title">
      <h2 className="group-title" id="steps-title">
        Cara pakai
      </h2>
      <ol className="list">
        {STEPS.map((step, index) => (
          <li key={step}>
            <div className="row">
              <span className="row-icon step-number">{index + 1}</span>
              <p className="row-title step-text">{step}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
