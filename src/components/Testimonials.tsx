import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function Testimonials() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="testimonials" className={`testimonials ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="testimonials-inner">
        <div className="testimonials-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">학생과 학부모의 후기</h2>
        </div>
        <div className="testimonials-grid">
          {instructor.testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-top">
                <div className="testimonial-stars">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="testimonial-content">"{t.content}"</p>
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
