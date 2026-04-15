import { instructor } from '../data/instructor';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">{instructor.name} 영어</div>
          <p className="footer-tagline">{instructor.headline}</p>
        </div>
        <div className="footer-contact">
          <a href={`tel:${instructor.contact.phone}`}>{instructor.contact.phone}</a>
          <span className="footer-divider" />
          <span>카카오: {instructor.contact.kakao}</span>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} {instructor.name} 영어. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
