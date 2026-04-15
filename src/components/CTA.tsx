import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function CTA() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="cta" className={`cta ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="cta-bg-orb" />
      <div className="cta-inner">
        <h2 className="cta-title">
          지금, 무료 상담으로<br />시작하세요
        </h2>
        <p className="cta-desc">
          {instructor.name} 강사와 1:1 맞춤 상담을 통해<br />
          학생에게 맞는 최적의 학습 방향을 찾아보세요.
        </p>
        <a href={`tel:${instructor.contact.phone}`} className="btn btn--primary btn--large">
          <span>무료 상담 신청</span>
          <div className="btn-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </a>
        <div className="cta-trust">
          <span>{instructor.stats[0].value} 강의 경력</span>
          <span className="cta-trust-divider" />
          <span>{instructor.stats[1].value} 지도 학생</span>
          <span className="cta-trust-divider" />
          <span>만족도 {instructor.stats[2].value}</span>
        </div>
      </div>
    </section>
  );
}
