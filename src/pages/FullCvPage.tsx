import ProfileHeader from '../components/ProfileHeader';
import TocSidebar, { type TocItem } from '../components/TocSidebar';
import { PROFILE } from '../data/profileData';

const CV_TOC: TocItem[] = [
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education' },
  {
    id: 'publications',
    label: 'Projects & Labs',
    children: [
      { id: 'security-projects', label: 'Security Engineering & AI' },
      { id: 'security-labs', label: 'Cloud & OWASP Labs' },
    ],
  },
  {
    id: 'others',
    label: 'Others',
    children: [
      { id: 'skills', label: 'Technical Skills' },
      { id: 'certifications', label: 'Training & Certifications' },
      { id: 'traits', label: 'Professional Traits' },
      { id: 'personal-info', label: 'Personal Info & Languages' },
    ],
  },
];

export default function FullCvPage() {
  return (
    <div className="quarto-container page-layout-with-toc">
      <main className="content" id="quarto-document-content">
        <header id="title-block-header" className="quarto-title-block">
          <h1 className="title">Curriculum Vitae</h1>
        </header>

        <ProfileHeader />

        <div className="cv-download">
          <a
            href={PROFILE.resumePdf}
            className="btn-pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV (PDF)
          </a>
        </div>

        <div className="cv-pdf-embed">
          <iframe
            src={`${PROFILE.resumePdf}#view=FitH&navpanes=0`}
            title="Sudhir Gunnam Curriculum Vitae PDF"
          />
        </div>

        <section id="experience" className="level2">
          <h2 className="anchored">
            Work Experience
            <a className="anchorjs-link" href="#experience" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <div className="cv-vita">
            <dl>
              <dt>Mar 2026 – June 2026</dt>
              <dd>
                <strong>Unified Mentor</strong> — Cyber Security Intern
                <ul style={{ marginTop: '0.4rem', marginBottom: 0 }}>
                  <li>Assisted in monitoring IT environments and SIEM alerts to identify potential security incidents.</li>
                  <li>Collaborated with team members to investigate and triage alerts, raising incident tickets with detailed analysis and remediation steps.</li>
                  <li>Contributed to maintenance and enhancement of the existing toolset for optimal service availability and performance.</li>
                  <li>Configured logs into SIEM tools to establish application monitoring.</li>
                  <li>Assisted in testing detection rules and minimizing false positives through rule fine-tuning.</li>
                  <li>Supported departments and critical projects for information security implementation.</li>
                  <li>Assisted in conducting Risk Assessments, Audits, and supporting External Audits around information security.</li>
                  <li>Assisted in assessing vendor information security posture, identifying environment gaps/risks, and recommending mitigations.</li>
                </ul>
              </dd>
            </dl>
          </div>
        </section>

        <section id="education" className="level2">
          <h2 className="anchored">
            Education
            <a className="anchorjs-link" href="#education" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <div className="cv-vita">
            <dl>
              <dt>Pursuing</dt>
              <dd>
                <strong>DVR &amp; Dr. HS MIC College</strong> — Bachelor’s in Information Technology
                <br />
                <span style={{ fontSize: '0.94rem', color: '#495057' }}>
                  <em>Modules:</em> Computer Networks, Operating Systems, Database Management Systems (DBMS), Data Structures and Algorithms, Python Programming, Java Programming, Software Engineering, Web Technologies, and Cybersecurity.
                </span>
              </dd>

              <dt>Mar 2024</dt>
              <dd>
                <strong>Impuls Jr College</strong> — 12th Class
              </dd>
            </dl>
          </div>
        </section>

        <section id="publications" className="level2">
          <h2 className="anchored">
            Projects &amp; Labs
            <a className="anchorjs-link" href="#publications" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>

          <section id="security-projects" className="level3 pub-scroll-box">
            <h3 className="anchored">
              Security Engineering &amp; AI
              <a className="anchorjs-link" href="#security-projects" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <ol>
              <li>
                <strong>GraphGuard AI</strong> — Developed a cybersecurity investigation tool using Python, FastAPI, and FalkorDB to analyze domain and IP connections.{' '}
                <a href="https://github.com/sudhir734" target="_blank" rel="noopener noreferrer">
                  [GitHub]
                </a>
              </li>
              <li>
                <strong>SentinelShield</strong> — Web intrusion detection and threat mitigation tool inspecting incoming HTTP traffic for SQL injection, XSS, and anomalous payloads.{' '}
                <a href="https://github.com/sudhir734/SentinelShield" target="_blank" rel="noopener noreferrer">
                  [Codes]
                </a>
              </li>
            </ol>
          </section>

          <section id="security-labs" className="level3 pub-scroll-box">
            <h3 className="anchored">
              Cloud &amp; OWASP Labs
              <a className="anchorjs-link" href="#security-labs" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <ol>
              <li>
                <strong>OWASP Top 10 Lab Series</strong> — Used Burp Suite and DVWA to simulate and mitigate OWASP vulnerabilities including Cross-Site Scripting (XSS), SQL Injection (SQLi), and Broken Authentication.
              </li>
              <li>
                <strong>Secure File Transfer Monitor</strong> — Simulated Azure VM deployment and applied Network Security Group (NSG) rules alongside Microsoft Defender for Cloud for endpoint protection monitoring.{' '}
                <a
                  href="https://github.com/sudhir734/Secure-file-transfer-monitor"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  [Codes]
                </a>
              </li>
            </ol>
          </section>
        </section>

        <section id="others" className="level2">
          <h2 className="anchored">
            Others
            <a className="anchorjs-link" href="#others" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>

          <section id="skills" className="level3">
            <h3 className="anchored">
              Technical Skills
              <a className="anchorjs-link" href="#skills" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <div className="cv-vita">
              <dl>
                <dt>Industry Standards</dt>
                <dd>ISO 27001, Cyber Essentials, NIST, CIS Controls, PCI DSS, MITRE ATT&amp;CK, OWASP Top 10</dd>

                <dt>SIEM Tools</dt>
                <dd>Splunk, ArcSight (log analysis and threat detection)</dd>

                <dt>Vulnerability Mgmt.</dt>
                <dd>Nessus, Qualys, Nmap, Zenmap, Wireshark, Burp Suite</dd>

                <dt>EDR Platforms</dt>
                <dd>SentinelOne, CrowdStrike, Microsoft Defender</dd>

                <dt>Endpoint Security</dt>
                <dd>McAfee, Kaspersky, Bitdefender</dd>

                <dt>Email &amp; Awareness</dt>
                <dd>Mimecast (Email Security), KnowBe4 (Security Awareness Training)</dd>

                <dt>Network Security</dt>
                <dd>IDS, IPS, TCP/IP, OSI Model, Firewalls, DDoS</dd>

                <dt>Cloud Technology</dt>
                <dd>AWS, Microsoft 365, Google Workspace</dd>

                <dt>Languages</dt>
                <dd>C, Python, HTML &amp; CSS</dd>

                <dt>Operating Systems</dt>
                <dd>Windows, Linux, macOS</dd>

                <dt>Labs &amp; Platforms</dt>
                <dd>TryHackMe, Hack The Box</dd>
              </dl>
            </div>
          </section>

          <section id="certifications" className="level3">
            <h3 className="anchored">
              Training &amp; Certifications
              <a className="anchorjs-link" href="#certifications" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <ul>
              <li>Certified Ethical Hacker</li>
              <li>TryHackMe Streak: Top 5%</li>
              <li>Pursuing CompTIA Security+</li>
              <li>Pursuing CompTIA CySA+</li>
            </ul>
          </section>

          <section id="traits" className="level3">
            <h3 className="anchored">
              Professional Traits
              <a className="anchorjs-link" href="#traits" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <ul>
              <li>Strong analytical mindset with a detail-oriented approach to threat analysis</li>
              <li>Confident communicator able to break down technical issues for non-technical stakeholders</li>
              <li>Thrive in team-based environments and equally effective in self-paced learning</li>
              <li>Comfortable in Agile environments and eager to work in high-paced security teams</li>
              <li>Strong relationship building, team collaboration, and quick adaptability</li>
            </ul>
          </section>

          <section id="personal-info" className="level3">
            <h3 className="anchored">
              Personal Information &amp; Languages
              <a className="anchorjs-link" href="#personal-info" aria-label="Anchor">
                <i className="bi bi-link-45deg" />
              </a>
            </h3>
            <div className="cv-vita">
              <dl>
                <dt>Phone</dt>
                <dd>{PROFILE.phoneDisplay}</dd>

                <dt>Nationality</dt>
                <dd>Indian</dd>

                <dt>Current Location</dt>
                <dd>India</dd>

                <dt>Availability</dt>
                <dd>Available for internship opportunities / Full-time jobs</dd>

                <dt>Languages</dt>
                <dd>Telugu, English, Hindi, Japanese (N5), Tamil</dd>

                <dt>References</dt>
                <dd>Available on request</dd>
              </dl>
            </div>
          </section>
        </section>
      </main>

      <TocSidebar items={CV_TOC} />
    </div>
  );
}
