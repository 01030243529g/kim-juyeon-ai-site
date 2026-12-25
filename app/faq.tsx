import faq from "../data/faq.json";

export default function FAQ() {
  return <section className="site-faq section-pad" id="faq" aria-labelledby="faq-title">
    <div className="section-heading centered"><p className="section-kicker">FAQ</p><h2 id="faq-title">자주 묻는 질문</h2></div>
    <div className="faq-list">{faq.map(item => <details key={item.q}>
      <summary>{item.q}</summary><div className="faq-answer"><p>{item.a}</p>
      <div className="faq-links">{item.links.map(([label, href]) => <a key={href} href={href} {...(href.startsWith("https://") ? {target:"_blank", rel:"noopener noreferrer"} : {})}>{label} →</a>)}</div></div>
    </details>)}</div>
  </section>;
}
