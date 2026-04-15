import { instructor } from '../data/instructor';
import instructorImg from '../assets/instructor.jpg';

export function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="pulse-dot"></span>
              PRIVATE TUTORING STANDARD
            </div>
            
            <h1 className="hero-title">
              단 한 명을 위한,<br/>
              <span className="text-light-gray">타협 없는</span> 영어의 기준.
            </h1>
            
            <p className="hero-desc">
              12년의 현장 경험과 데이터로 증명합니다. 학생 고유의 학습 패턴을 분석하여, 단순한 성적 향상을 넘어선 근본적인 사고력을 길러냅니다.
            </p>
            
            <div className="hero-actions">
              <a href="#consult" className="btn btn--primary">
                <span>1:1 무료 진단받기</span>
                <div className="btn-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </a>
              <a href="#curriculum" className="btn btn--ghost text-dark">
                커리큘럼 확인
              </a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-image-inner">
                <img
                  src={instructorImg}
                  alt={`${instructor.name} 강사`}
                  width={400}
                  height={500}
                  className="hero-image"
                />
              </div>
              <div className="hero-badge">
                <div className="hero-badge-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 20H20M4 14L8 10L12 14L20 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div className="hero-badge-text">
                  <p className="hero-badge-label">AVERAGE GROWTH</p>
                  <p className="hero-badge-value">2.1<span>등급 향상</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="social-proof">
        <div className="social-proof-inner">
          <div className="proof-item">
            <p className="proof-value">12<span>년</span></p>
            <p className="proof-label">대치동 현장 강의 경력</p>
          </div>
          <div className="proof-item">
            <p className="proof-value">534<span>명</span></p>
            <p className="proof-label">누적 1:1 밀착 지도</p>
          </div>
          <div className="proof-item">
            <p className="proof-value">4.9<span>/5.0</span></p>
            <p className="proof-label">수강생 최종 만족도</p>
          </div>
          <div className="proof-item">
            <p className="proof-value">94<span>%</span></p>
            <p className="proof-label">목표 등급 달성률</p>
          </div>
        </div>
      </section>
    </>
  );
}
