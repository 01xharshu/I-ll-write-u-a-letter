'use client';

import { useState, MouseEvent } from 'react';
import { LetterData } from '../types';

interface PostcardPreviewProps {
  data: LetterData;
  onClosePreview?: () => void;
  isReadOnly?: boolean;
}

export default function PostcardPreview({ data, onClosePreview, isReadOnly }: PostcardPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cardTransform, setCardTransform] = useState('');

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isOpen) return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; 
    const rotateY = ((x - centerX) / centerX) * 8;

    setCardTransform(`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    if (isOpen) return;
    setCardTransform(`perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`);
  };

  return (
    <div className={isOpen ? 'letter-open' : ''}>
      <div className="bg-container"></div>
      
      <div 
        className="overlay" 
        onClick={() => setIsOpen(false)}
      ></div>

      <div className="postcards-container relative z-40">
        
        {/* Back to Editor Button (hidden in read-only mode) */}
        {!isReadOnly && onClosePreview && (
            <button 
                onClick={onClosePreview} 
                className="absolute top-8 left-8 z-50 bg-white/80 hover:bg-white px-4 py-2 rounded-full shadow-lg font-sans text-sm font-bold tracking-widest uppercase text-[#3b4274] transition-all"
            >
                &larr; Back to Editor
            </button>
        )}

        {/* The Cohesive Folded Card */}
        <div 
            className="folded-card-container hover-3d"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ 
                transform: isOpen 
                    ? 'perspective(1200px) rotateY(180deg) scale3d(1, 1, 1)' 
                    : (cardTransform || undefined),
                transition: (!isOpen && cardTransform) ? 'transform 0.1s ease-out' : 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)'
            }}
        >
            {/* Front Face */}
            <div className="card-front-face" onClick={() => { setCardTransform(''); setIsOpen(true); }} title="Click to flip card">
                
                {/* Top Half (Flap) */}
                <div id="postcard-flap" className="postcard postcard-back">
                    <div className="left-col pointer-events-none">
                        <div className="header-text">THIS SPACE FOR WRITING MESSAGES</div>
                        <div className="vertical-text">Tichnor Art Company, L. A.</div>
                        
                        <div className="handwriting writing mt-2">
                            <span className="title-writing block">{data.title || 'Festival Annecy!'}</span>
                            <div className="whitespace-pre-wrap">{data.flapMessage || "Première fois de bénévolat, première fois le lac, première fois le festival, et bien que beaucoup d'appréhension, j'ai vu, expérimenté et fais de superbes rencontres! \ndéfinitivement à refaire!"}</div>
                            
                            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <span>XOXO</span>
                                <span>{data.signOff || "- CHA'"}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="right-col pointer-events-none">
                        <div className="stamp-area">
                            <div className="stamp-image">
                                <svg className="stamp-svg" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice">
                                    <rect x="0" y="0" width="100" height="120" fill="#e8f0fe" />
                                    <rect x="10" y="10" width="80" height="100" fill="none" stroke="#3b4274" strokeWidth={2} />
                                    <circle cx="50" cy="50" r="25" fill="none" stroke="#3b4274" strokeWidth={1.5} />
                                    <path d="M40 70 L50 30 L60 70" fill="none" stroke="#3b4274" strokeWidth={2} />
                                    <text x="50" y="95" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#3b4274" textAnchor="middle">POSTES</text>
                                    <text x="50" y="20" fontFamily="sans-serif" fontSize="8" fill="#3b4274" textAnchor="middle">REPUBLIQUE FRANCAISE</text>
                                    
                                    <g fill="white">
                                        <circle cx="0" cy="10" r="3"/><circle cx="0" cy="30" r="3"/><circle cx="0" cy="50" r="3"/><circle cx="0" cy="70" r="3"/><circle cx="0" cy="90" r="3"/><circle cx="0" cy="110" r="3"/>
                                        <circle cx="100" cy="10" r="3"/><circle cx="100" cy="30" r="3"/><circle cx="100" cy="50" r="3"/><circle cx="100" cy="70" r="3"/><circle cx="100" cy="90" r="3"/><circle cx="100" cy="110" r="3"/>
                                        <circle cx="20" cy="0" r="3"/><circle cx="40" cy="0" r="3"/><circle cx="60" cy="0" r="3"/><circle cx="80" cy="0" r="3"/>
                                        <circle cx="20" cy="120" r="3"/><circle cx="40" cy="120" r="3"/><circle cx="60" cy="120" r="3"/><circle cx="80" cy="120" r="3"/>
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <div className="postmark"></div>

                        <div className="postcard-title">
                            POST CARD
                        </div>
                        
                        <div className="address-to">
                            to <span className="handwriting" style={{ fontSize: '1.8rem' }}>{data.recipientName || 'Charline BODELET'}</span>
                        </div>

                        <div className="address-lines">
                            <div className="address-line"></div>
                            <div className="address-line"></div>
                             <div className="address-line">
                                 <span className="handwriting address-text" style={{ color: 'rgba(0,0,0,0.3)', fontSize: '1.2rem', bottom: '5px', right: '10px', left: 'auto', transform: 'rotate(0deg)' }}>{data.recipientAddress || '76015, FR'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Half (Front Photo) */}
                <div className="postcard postcard-front pointer-events-none">
                    <div className="postcard-image-container">
                        <img src="https://pbs.twimg.com/media/HJFO7MiaMAAgt5b?format=jpg&name=large" alt="Lake View" className="postcard-image" />
                        
                        <div className="cancellation-lines">
                            <div className="cancellation-line"></div>
                            <div className="cancellation-line"></div>
                            <div className="cancellation-line"></div>
                            <div className="cancellation-line"></div>
                            <div className="cancellation-line"></div>
                        </div>
                        <div className="cancellation-circle"></div>
                        
                        <div style={{ position: 'absolute', top: '10px', right: '15px', width: '40px', height: '50px', backgroundColor: 'rgba(220, 220, 210, 0.8)', border: '1px dotted rgba(0,0,0,0.5)', borderRadius: '2px' }}>
                             <div style={{ width: '100%', height: '100%', padding: '2px', boxSizing: 'border-box' }}>
                                 <div style={{ width: '100%', height: '100%', border: '1px solid rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                     <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid rgba(0,0,0,0.4)' }}></div>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Back Face (The Long Letter) */}
            <div id="long-letter" onClick={() => setIsOpen(false)} title="Click to flip back">
                <div className="absolute-inset-0" style={{ backgroundImage: 'radial-gradient(#d4cdb3 1px, transparent 1px)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}></div>
                
                {/* Inner Crease Line for realism */}
                <div style={{ position: 'absolute', top: '50%', left: '0', width: '100%', height: '1px', backgroundColor: 'rgba(0,0,0,0.1)', pointerEvents: 'none', zIndex: 5 }}></div>
                
                <div className="letter-header">
                    <span className="letter-header-text">Extract of complete letter</span>
                    <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="close-btn" aria-label="Close letter">&times;</button>
                </div>

                <div className="letter-content handwriting">
                    <span className="greeting">{data.greeting || 'Dearest Charline,'}</span>
                    <div 
                        className="whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{ __html: data.letterBody || "It feels like forever since I first arrived here at Festival d'Annecy. What started as just a volunteering gig has blossomed into an adventure I will never forget.\n\nThe lake is absolutely mesmerizing. Every morning the mist rolls off the water, and by noon it reflects the vibrant, chaotic energy of the thousands of creatives gathered here on the grass.\n\nCounting the days until I can tell you all the stories in person over a very long coffee." }}
                    />
                    <div className="sign-off">
                        <span className="with-love">With all my love,</span>
                        <span className="signature">{data.signOff || "- Cha'"}</span>
                    </div>
                </div>
            </div>

        </div>

      </div>
    </div>
  );
}
