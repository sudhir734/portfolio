import ProfileHeader from '../components/ProfileHeader';
import { FEATURED_WORK, PROFILE, type PageRoute } from '../data/profileData';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="quarto-container page-layout-article-only">
      <main className="content" id="quarto-document-content">
        <ProfileHeader />

        <div className="cv-download">
          <button
            type="button"
            className="btn-pdf"
            onClick={() => onNavigate('cv')}
          >
            View full CV
          </button>
          <a
            href={PROFILE.resumePdf}
            className="btn-pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV (PDF)
          </a>
        </div>

        <section id="research-topics" className="level2">
          <h2 className="anchored">
            Focus Areas &amp; Interests
            <a className="anchorjs-link" href="#research-topics" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <ul>
            <li>
              <strong>Defensive Operations, SIEM &amp; Cloud Monitoring</strong>
              <ul>
                <li>
                  SIEM log ingestion, alert triage, rule testing, and false-positive fine-tuning (Splunk, ArcSight)
                </li>
                <li>
                  Endpoint detection &amp; cloud protection (SentinelOne, CrowdStrike, Microsoft Defender, Azure NSG)
                </li>
                <li>
                  Risk assessments, compliance alignment, and vendor security posture reviews (ISO 27001, NIST, CIS, PCI DSS)
                </li>
              </ul>
            </li>
            <li>
              <strong>Offensive Security &amp; Vulnerability Assessment</strong>
              <ul>
                <li>
                  Web application vulnerability simulation and mitigation across OWASP Top 10 (Burp Suite, DVWA)
                </li>
                <li>
                  Network scanning, packet inspection, and vulnerability management (Nessus, Qualys, Nmap, Wireshark)
                </li>
                <li>
                  Hands-on red teaming &amp; penetration testing practice on TryHackMe (Top 5%) and Hack The Box
                </li>
              </ul>
            </li>
          </ul>
        </section>

        <section id="biography" className="level2">
          <h2 className="anchored">
            Biography
            <a className="anchorjs-link" href="#biography" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <p>
            Sudhir Gunnam is an undergraduate pursuing a Bachelor’s degree in Information Technology at DVR &amp; Dr. HS MIC College, Andhra Pradesh, India, with hands-on experience in network security, Python, Linux, ethical hacking, and vulnerability assessment. From March to June 2026, he served as a Cyber Security Intern at Unified Mentor, where he assisted in monitoring IT environments and SIEM alerts, configuring application log ingestion, fine-tuning detection rules, and supporting risk assessments and audits. He actively builds security tooling such as <em>GraphGuard AI</em> and practices offensive/defensive workflows on TryHackMe (Top 5%) and Hack The Box.
          </p>
        </section>

        <section id="featured-publications" className="level2">
          <h2 className="anchored">
            Featured Projects &amp; Labs
            <a className="anchorjs-link" href="#featured-publications" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <ul>
            {FEATURED_WORK.map((item, idx) => (
              <li key={idx}>
                <strong>{item.authors}</strong>, “{item.title},” <em>{item.venue}</em>, {item.date}.{' '}
                {item.tier && <strong>{item.tier}</strong>}{' '}
                {item.links.map((lnk) => (
                  <a
                    key={lnk.label}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ marginLeft: '0.25rem' }}
                  >
                    [{lnk.label}]
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section id="awardshonors" className="level2">
          <h2 className="anchored">
            Training &amp; Certifications
            <a className="anchorjs-link" href="#awardshonors" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <ul>
            <li>Certified Ethical Hacker</li>
            <li>TryHackMe Streak: Top 5%</li>
            <li>Pursuing CompTIA Security+</li>
            <li>Pursuing CompTIA CySA+</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
