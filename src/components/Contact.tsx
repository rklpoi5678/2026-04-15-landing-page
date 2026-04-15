import { useScrollReveal } from '../hooks/useScrollReveal';

export function Contact() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="contact" className={`contact ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="contact-inner">
        <div className="contact-info">
          <h2 className="contact-title">문의</h2>
          <div className="contact-phone">042-488-1211</div>
          <p className="contact-address">
            (35241) 대전시 서구 둔산로 134, 아베스빌딩
          </p>
          
          <div className="contact-socials">
            {/* Kakao icon */}
            <a href="#" className="social-icon kakao" aria-label="KaKaoTalk">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4C7.03 4 3 7.03 3 10.76c0 2.43 1.63 4.54 4.09 5.67l-.87 3.19c-.06.2.14.37.33.26l3.78-2.52c.54.1 1.09.15 1.67.15 4.97 0 9-3.03 9-6.76C21 7.03 16.97 4 12 4z"/></svg>
            </a>
            {/* Instagram */}
            <a href="#" className="social-icon instagram" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            {/* Naver Blog */}
            <a href="#" className="social-icon blog" aria-label="Naver Blog">
               <span style={{ fontWeight: 800, fontSize: '18px' }}>b</span>
            </a>
            {/* Naver Band / Website placeholder etc. */}
            <a href="#" className="social-icon band" aria-label="Naver Band">
              <span style={{ fontWeight: 800, fontSize: '18px', fontStyle: 'italic' }}>b</span>
            </a>
          </div>

          <a href="https://motiveedu.co.kr/" target="_blank" rel="noopener noreferrer" className="contact-weblink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"></path></svg>
            모티브에듀학원 사이트
          </a>
        </div>
        
        <div className="contact-map-wrapper">
           <div className="contact-map">
              <div className="map-placeholder"></div>
           </div>
        </div>
      </div>
    </section>
  );
}
