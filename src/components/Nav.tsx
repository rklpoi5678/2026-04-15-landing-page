import { instructor } from '../data/instructor';

export function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#" className="nav-logo">{instructor.name} 영어</a>
        <ul className="nav-menu">
          <li><a href="#about">소개</a></li>
          <li><a href="#features">커리큘럼</a></li>
          <li><a href="#testimonials">후기</a></li>
        </ul>
        <a href="#cta" className="nav-cta">상담 신청</a>
      </div>
    </nav>
  );
}
