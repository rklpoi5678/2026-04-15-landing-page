import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function Features() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="features" className={`features ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="features-inner">
        <div className="features-header">
          <span className="section-tag">Curriculum</span>
          <h2 className="section-title">체계적인 커리큘럼</h2>
          <p className="features-subtitle">
            학생의 수준과 목표에 맞춘 4가지 핵심 교육 프로그램
          </p>
        </div>
        <div className="features-grid">
          {instructor.features.map((feature, index) => (
            <div
              key={feature.id}
              className="feature-card"
            >
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.description}</p>
              </div>
              <div className="feature-number">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
