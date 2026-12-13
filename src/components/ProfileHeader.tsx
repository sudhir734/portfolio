import { PROFILE } from '../data/profileData';

export default function ProfileHeader() {
  return (
    <div className="cv-header">
      <img
        src="./profile.jpg"
        alt={PROFILE.name}
        className="profile-photo"
      />

      <div className="cv-header-text">
        <div className="cv-name">{PROFILE.name}</div>

        <div className="cv-role">{PROFILE.role}</div>

        <div className="cv-affiliation">{PROFILE.affiliation}</div>

        <div className="cv-role-sub">{PROFILE.roleSub}</div>

        <div className="cv-contact">
          <strong>Contact:</strong>{' '}
          <a href={PROFILE.emailHref}>{PROFILE.emailDisplay}</a> ·{' '}
          <span>{PROFILE.phoneDisplay}</span>
        </div>

        <div className="cv-links">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github" aria-hidden="true" />
            <span>GitHub (sudhir734)</span>
          </a>
          <span className="sep">·</span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-linkedin" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <span className="sep">·</span>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
            <span>Resume (PDF)</span>
          </a>
          <span className="sep">·</span>
          <a href={PROFILE.emailHref}>
            <i className="bi bi-envelope" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
