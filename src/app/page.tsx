'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import LZString from 'lz-string';
import { LetterData } from '../types';
import PostcardPreview from '../components/PostcardPreview';
import EditorToolbar from '../components/EditorToolbar';

function LetterApp() {
  const searchParams = useSearchParams();
  const d = searchParams.get('d');

  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isFrontMode, setIsFrontMode] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  
  const [shareLink, setShareLink] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);

  // Letter State
  const [data, setData] = useState<LetterData>({
    title: 'Festival Annecy!',
    flapMessage: "Première fois de bénévolat, première fois le lac, première fois le festival, et bien que beaucoup d'appréhension, j'ai vu, expérimenté et fais de superbes rencontres! \ndéfinitivement à refaire!",
    signOff: "- CHA'",
    recipientName: 'Charline BODELET',
    recipientAddress: '76015, FR',
    greeting: 'Dearest Charline,',
    letterBody: "It feels like forever since I first arrived here at Festival d'Annecy. What started as just a volunteering gig has blossomed into an adventure I will never forget.\n\nThe lake is absolutely mesmerizing. Every morning the mist rolls off the water, and by noon it reflects the vibrant, chaotic energy of the thousands of creatives gathered here on the grass.\n\nCounting the days until I can tell you all the stories in person over a very long coffee."
  });

  useEffect(() => {
    if (d) {
      try {
        const decompressed = LZString.decompressFromEncodedURIComponent(d);
        if (decompressed) {
          const parsed = JSON.parse(decompressed) as LetterData;
          if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
             setIsExpired(true);
          } else {
             setData(parsed);
             setIsPreviewMode(true); 
             setIsReadOnly(true);
          }
        }
      } catch (e) {
        console.error("Invalid letter link");
      }
    }
  }, [d]);

  const updateData = (key: keyof LetterData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const handleFormat = (format: string) => {
    console.log("Format requested:", format);
  };

  const handleShare = () => {
    const payload: LetterData = {
        ...data,
        expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
    };
    const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(payload));
    const url = `${window.location.origin}/?d=${compressed}`;
    setShareLink(url);
    setShowShareModal(true);
  };

  if (isExpired) {
      return (
          <div className="editor-layout" style={{ justifyContent: 'center', backgroundColor: '#1a1a1a', color: 'white' }}>
              <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Letter Expired</h1>
              <p style={{ color: '#aaa', fontSize: '1.2rem', maxWidth: '400px', textAlign: 'center' }}>
                  This handwritten letter was sealed with a 24-hour spell and has now faded from memory.
              </p>
              <button onClick={() => window.location.href = '/'} className="glass-button" style={{ marginTop: '3rem', background: 'rgba(255,255,255,0.1)' }}>
                  Write a new letter
              </button>
          </div>
      );
  }

  if (isPreviewMode) {
    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <PostcardPreview data={data} onClosePreview={isReadOnly ? undefined : () => setIsPreviewMode(false)} isReadOnly={isReadOnly} />
            {isReadOnly && (
                <button 
                    onClick={() => window.location.href = '/'} 
                    className="glass-button" 
                    style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 1000 }}
                >
                    Write Your Own
                </button>
            )}
        </div>
    );
  }

  return (
    <div className="editor-layout">
      <div className="editor-title">Text Editor</div>

      <EditorToolbar 
        onPreview={() => setIsPreviewMode(true)} 
        onFormat={handleFormat}
        isFrontMode={isFrontMode}
        setIsFrontMode={setIsFrontMode}
      />

      {!isFrontMode ? (
        <textarea 
          className="editor-content-area"
          placeholder="Start writing your main letter here..."
          value={data.letterBody}
          onChange={(e) => updateData('letterBody', e.target.value)}
        />
      ) : (
        <div className="editor-content-area" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
                className="editor-input" 
                style={{ fontSize: '2rem', fontWeight: 'bold' }}
                placeholder="Title (e.g. Festival Annecy!)"
                value={data.title} 
                onChange={(e) => updateData('title', e.target.value)}
            />
            
            <textarea 
                className="editor-input editor-textarea" 
                style={{ fontSize: '1.1rem', minHeight: '120px' }}
                placeholder="Write a short message for the flap..."
                value={data.flapMessage} 
                onChange={(e) => updateData('flapMessage', e.target.value)}
            />
            
            <input 
                className="editor-input" 
                style={{ textAlign: 'right', fontStyle: 'italic', color: '#666' }}
                placeholder="Sign off (e.g. XOXO - CHA')"
                value={data.signOff} 
                onChange={(e) => updateData('signOff', e.target.value)}
            />
            
            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#aaa', textTransform: 'uppercase' }}>Deliver To</span>
                
                <input 
                    className="editor-input" 
                    style={{ fontSize: '1.6rem', textAlign: 'right' }}
                    placeholder="Recipient Name"
                    value={data.recipientName} 
                    onChange={(e) => updateData('recipientName', e.target.value)}
                />
                <input 
                    className="editor-input" 
                    style={{ textAlign: 'right', color: '#666' }}
                    placeholder="Recipient Address"
                    value={data.recipientAddress} 
                    onChange={(e) => updateData('recipientAddress', e.target.value)}
                />
            </div>
            
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <input 
                    className="editor-input" 
                    style={{ fontSize: '1.2rem' }}
                    placeholder="Main Letter Greeting (e.g. Dearest Charline,)"
                    value={data.greeting} 
                    onChange={(e) => updateData('greeting', e.target.value)}
                />
            </div>
        </div>
      )}

      <div style={{ marginTop: 'auto', marginBottom: '3rem', display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setIsPreviewMode(true)}
            className="glass-button"
            style={{ background: 'rgba(59, 66, 116, 0.1)', borderColor: 'rgba(59, 66, 116, 0.2)' }}
          >
            Preview Postcard
          </button>

          <button 
            onClick={handleShare}
            className="glass-button"
            style={{ background: 'rgba(59, 66, 116, 0.8)', color: 'white' }}
          >
            Generate Link
          </button>
      </div>

      {showShareModal && (
          <div className="glass-modal-overlay" onClick={() => setShowShareModal(false)}>
              <div className="glass-modal" onClick={e => e.stopPropagation()}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>Your Letter is Ready!</h3>
                  <p style={{ color: '#666', marginBottom: '2rem' }}>This magical link will self-destruct in exactly 24 hours. Anyone with the link can read your letter until then.</p>
                  
                  <input 
                    type="text" 
                    value={shareLink} 
                    readOnly 
                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(255,255,255,0.5)', marginBottom: '1rem', outline: 'none', color: '#555' }}
                    onClick={e => e.currentTarget.select()}
                  />
                  
                  <button 
                    onClick={() => {
                        navigator.clipboard.writeText(shareLink);
                        alert("Link copied to clipboard!");
                        setShowShareModal(false);
                    }}
                    className="glass-button"
                    style={{ background: 'rgba(59, 66, 116, 0.8)', color: 'white', width: '100%' }}
                  >
                      Copy Link
                  </button>
              </div>
          </div>
      )}

    </div>
  );
}

export default function Home() {
    return (
        <Suspense fallback={<div className="editor-layout">Loading magical letter...</div>}>
            <LetterApp />
        </Suspense>
    );
}
