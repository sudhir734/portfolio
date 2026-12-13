import TocSidebar, { type TocItem } from '../components/TocSidebar';
import { CONFERENCE_ROWS, PROFILE } from '../data/profileData';

const CONF_TOC: TocItem[] = [
  { id: 'conference-list', label: 'Conference List (Computer Security)' },
  { id: 'workshop-deadlines', label: 'Workshop Deadlines' },
  {
    id: 'by-tier',
    label: 'By Tier',
    children: [
      { id: 'tier1', label: 'Tier 1' },
      { id: 'tier2', label: 'Tier 2' },
      { id: 'tier3', label: 'Tier 3' },
    ],
  },
  { id: 'journal', label: 'Journal' },
];

const YEARS = ['2027', '2026', '2025', '2024'];

export default function ConferencesPage() {
  return (
    <div className="quarto-container page-layout-with-toc">
      <main className="content" id="quarto-document-content">
        <header id="title-block-header" className="quarto-title-block">
          <h1 className="title">Conference Deadlines</h1>
        </header>

        <div className="callout-note">
          <div className="callout-header">
            <i className="bi bi-info-circle" aria-hidden="true" />
            <span>About</span>
          </div>
          <div className="callout-body">
            <p>
              Reference tracker adapted from academic security venue calendars for{' '}
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                {PROFILE.name}
              </a>
              . Tracks Computer Security conference rankings, CFP deadlines, and top venues of interest. Dates are updated periodically—verify official CFP pages before submission.
            </p>
          </div>
        </div>

        <p>
          <strong>Ranking (Computer Security)</strong>
        </p>
        <ul>
          <li>
            <a
              href="https://research.com/conference-rankings/computer-science/computer-security-cryptography"
              target="_blank"
              rel="noopener noreferrer"
            >
              Research.com — Best Computer Science Conferences for Computer Security and Cryptography
            </a>
          </li>
          <li>
            <a
              href="https://scholar.google.com/citations?view_op=top_venues&hl=en&vq=eng_computersecuritycryptography"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar — Top Publications for Computer Security &amp; Cryptography
            </a>
          </li>
          <li>
            <a
              href="http://faculty.cs.tamu.edu/guofei/sec_conf_stat.htm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Computer Security Conference Ranking and Statistic by Guofei Gu
            </a>
          </li>
          <li>
            <a
              href="http://jianying.space/conference-ranking.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Top Cyber Security Conferences Ranking by Jianying Zhou
            </a>
          </li>
        </ul>

        <p>
          <strong>CFP Calendar</strong>
        </p>
        <ul>
          <li>
            <a href="https://sec-deadlines.github.io/" target="_blank" rel="noopener noreferrer">
              sec-deadlines.github.io
            </a>
          </li>
          <li>
            <a
              href="http://www.ieee-security.org/CFP/Cipher-Call-for-Papers.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              IEEE Cipher’s Calendar of Security and Privacy Related Events
            </a>
          </li>
          <li>
            <a href="http://www.wikicfp.com/cfp/" target="_blank" rel="noopener noreferrer">
              WikiCFP
            </a>
          </li>
        </ul>

        <section id="conference-list" className="level2">
          <h2 className="anchored">
            Conference List (Computer Security)
            <a className="anchorjs-link" href="#conference-list" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>

          <div className="table-scroll table-scroll-wide">
            <table>
              <thead>
                <tr>
                  <th>Conf</th>
                  <th>Approx. DL</th>
                  {YEARS.map((y) => (
                    <th key={y}>{y}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CONFERENCE_ROWS.map((row) => (
                  <tr key={row.conf}>
                    <td>
                      {row.conf}{' '}
                      <a
                        href={row.scholarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Google Scholar h5-index"
                        aria-label="h5-index"
                      >
                        <i className="bi bi-bar-chart-line" />
                      </a>
                    </td>
                    <td>{row.approxDl}</td>
                    {YEARS.map((y) => {
                      const entry = row.years[y];
                      return (
                        <td key={y}>
                          {entry ? (
                            <>
                              {entry.url ? (
                                <a href={entry.url} target="_blank" rel="noopener noreferrer">
                                  {entry.label}
                                </a>
                              ) : (
                                entry.label
                              )}
                              {entry.dl && (
                                <>
                                  <br />
                                  {entry.dl}
                                </>
                              )}
                            </>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="workshop-deadlines" className="level2">
          <h2 className="anchored">
            Workshop Deadlines
            <a className="anchorjs-link" href="#workshop-deadlines" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Conference</th>
                  <th>Submission</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Infocom-MobiSec', 'mid. Jan'],
                  ['Infocom-BigSecurity', 'mid. Jan'],
                  ['USENIX-CSET', 'end. May'],
                  ['USENIX-WOOT', 'end. May'],
                  ['USENIX-FOCI', 'beg. Jun'],
                  ['ACM CCS-AIsec', 'beg. Jul'],
                  ['ACSAC-DYNAMICS', 'end. Sep'],
                  ['NIPS-SML', 'end. Oct'],
                  ['AAAI-AICS', 'mid. Nov'],
                  ['S&P-DLS', 'mid. Dec'],
                ].map(([name, sub]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{sub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="by-tier" className="level2">
          <h2 className="anchored">
            By Tier
            <a className="anchorjs-link" href="#by-tier" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>

          <section id="tier1" className="level3">
            <h3 className="anchored">Tier 1</h3>
            <ul>
              <li>CCS — ACM Conference on Computer and Communications Security</li>
              <li>USENIX Security — USENIX Security Symposium</li>
              <li>NDSS — Network and Distributed System Security Symposium</li>
              <li>IEEE S&amp;P — IEEE Symposium on Security and Privacy</li>
            </ul>
          </section>

          <section id="tier2" className="level3">
            <h3 className="anchored">Tier 2</h3>
            <ul>
              <li>RAID — Research in Attacks, Intrusions and Defenses</li>
              <li>ESORICS — European Symposium on Research in Computer Security</li>
              <li>ACSAC — Annual Computer Security Applications Conference</li>
              <li>IMC — Internet Measurement Conference</li>
              <li>AsiaCCS — ACM ASIA Conference on Computer and Communications Security</li>
              <li>IEEE EuroS&amp;P / DSN / CSF</li>
            </ul>
          </section>

          <section id="tier3" className="level3">
            <h3 className="anchored">Tier 3</h3>
            <ul>
              <li>ACNS, SAC, CODASPY, CNS, SOUPS, WiSec, DIMVA, ISC, SecureComm, ICICS, ICISC</li>
            </ul>
          </section>
        </section>

        <section id="journal" className="level2">
          <h2 className="anchored">
            Journal
            <a className="anchorjs-link" href="#journal" aria-label="Anchor">
              <i className="bi bi-link-45deg" />
            </a>
          </h2>
          <ul>
            <li>
              <a
                href="https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=8858"
                target="_blank"
                rel="noopener noreferrer"
              >
                IEEE Transactions on Dependable and Secure Computing (TDSC)
              </a>
            </li>
            <li>
              <a
                href="https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=10206"
                target="_blank"
                rel="noopener noreferrer"
              >
                IEEE Transactions on Information Forensics and Security (TIFS)
              </a>
            </li>
            <li>
              <a href="https://dl.acm.org/journal/tops" target="_blank" rel="noopener noreferrer">
                ACM Transactions on Privacy and Security (TOPS)
              </a>
            </li>
            <li>
              <a href="https://dl.acm.org/journal/dtrap" target="_blank" rel="noopener noreferrer">
                ACM Digital Threats: Research and Practice (DTRAP)
              </a>
            </li>
          </ul>
        </section>
      </main>

      <TocSidebar items={CONF_TOC} />
    </div>
  );
}
