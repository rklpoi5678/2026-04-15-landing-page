import { useScrollReveal } from '../hooks/useScrollReveal';

export function About() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="about" className={`about ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="about-inner">
        <div className="about-text">
          <div className="about-tag">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            PHILOSOPHY
          </div>
          <h2 className="about-title">
            학생의 고유한 호흡을<br/>이해하는 것, 변화의 시작입니다.
          </h2>
          
          <div className="about-desc-wrapper">
            <p className="about-desc">
              "같은 학년, 같은 점수라도 아이들이 영어를 어려워하는 근본적인 이유는 모두 다릅니다. 단어의 뉘앙스를 놓치는지, 문장 구조 파악이 안 되는지 정확히 진단하는 것이 교육의 첫걸음입니다."
            </p>
            <p className="about-desc mt-2">
              천편일률적인 공장형 커리큘럼은 지양합니다. 학생 한 명의 속도에 맞춘 섬세한 티칭과 매 수업 제공되는 밀착 리포트로 진짜 실력이 자라는 과정을 증명합니다.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-grid-item">
              <div className="about-grid-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
              현재 수준 정밀 진단
            </div>
            <div className="about-grid-item">
              <div className="about-grid-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
              목표 기반 맞춤 로드맵
            </div>
            <div className="about-grid-item">
              <div className="about-grid-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
              취약점 중심 집중 공략
            </div>
            <div className="about-grid-item">
              <div className="about-grid-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
              매 수업 직후 상세 리포트
            </div>
          </div>
        </div>
        
        <div className="about-visual">
          <div className="about-image-back">
             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80" alt="Teaching environment" />
          </div>
          <div className="about-image-front">
             <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" alt="Study materials" />
          </div>
        </div>
      </div>
    </section>
  );
}
