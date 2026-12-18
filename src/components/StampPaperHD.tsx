import React, { forwardRef } from 'react';
import { toBengaliNumber } from '../utils/bengaliNumerals';
import { EXACT_STAMP_HEADER_BASE64 } from '../assets/exactStampHeaderBase64';

export interface StampPaperHDProps {
  fullName: string;
  nickname?: string;
  dateBengali: string;
  serialNumber: string;
  sins: string[];
  pledges: string[];
  penaltyFeast?: string;
  appUrl?: string;
}

export const StampPaperHD = forwardRef<HTMLDivElement, StampPaperHDProps>(
  (
    {
      fullName,
      nickname,
      dateBengali,
      serialNumber,
      sins,
      pledges,
      penaltyFeast = 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।',
      appUrl = 'https://papmocon2027.vercel.app',
    },
    ref
  ) => {
    const hasName = Boolean(fullName && fullName.trim().length > 0);
    const displayName = hasName ? fullName.trim() : '';
    const displayNickname = nickname?.trim() ? `(ওরফে "${nickname.trim()}")` : '';

    const totalItems = sins.length + pledges.length;
    const isDense = totalItems > 6;
    const itemFontSize = isDense ? '14.5px' : '15.5px';
    const itemLineHeight = isDense ? 1.35 : 1.42;
    const sectionPadding = isDense ? '8px 12px' : '10px 14px';
    const listGap = isDense ? '4px' : '6px';

    return (
      <div
        ref={ref}
        id="stamp-916-hd-node"
        style={{
          width: '1080px',
          height: '1920px',
          boxSizing: 'border-box',
          fontFamily: "'Hind Siliguri', 'Tiro Bangla', 'Noto Serif Bengali', sans-serif",
          backgroundColor: '#f3efe4',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.7) 0%, rgba(238, 230, 214, 0.5) 100%),
            radial-gradient(rgba(6, 95, 70, 0.025) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '100% 100%, 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '36px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Compact, Well-Proportioned Stamp Document (920px width for elegant 9:16 portrait ratio) */}
        <div
          style={{
            width: '920px',
            backgroundColor: '#faf8ee',
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.8) 0%, rgba(246, 244, 230, 0.4) 100%)
            `,
            boxSizing: 'border-box',
            border: '3.5px solid #065f46',
            borderRadius: '4px',
            padding: '7px',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12), 0 3px 10px rgba(0, 0, 0, 0.06)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Inner Legal Green Border */}
          <div
            style={{
              border: '2px solid #047857',
              padding: '18px 24px',
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#faf8ee',
            }}
          >
            {/* Corner Ornaments */}
            <div style={{ position: 'absolute', top: '5px', left: '8px', color: '#065f46', fontSize: '15px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', top: '5px', right: '8px', color: '#065f46', fontSize: '15px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', bottom: '5px', left: '8px', color: '#065f46', fontSize: '15px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', bottom: '5px', right: '8px', color: '#065f46', fontSize: '15px', fontWeight: 'bold' }}>❖</div>

            {/* Authentic Center Watermark Seal (Low Opacity, Zero Letter Spacing to avoid broken ligatures) */}
            <div
              style={{
                position: 'absolute',
                top: '55%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '480px',
                height: '480px',
                pointerEvents: 'none',
                opacity: 0.05,
                zIndex: 0,
              }}
            >
              <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none" stroke="#065f46">
                <circle cx="200" cy="200" r="185" strokeWidth="4" />
                <circle cx="200" cy="200" r="172" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx="200" cy="200" r="135" strokeWidth="2" />
                <g transform="translate(140, 150) scale(0.6)" strokeWidth="3" fill="#065f46" fillOpacity="0.3">
                  <path d="M 100 20 C 80 50 85 90 100 110 C 115 90 120 50 100 20 Z" />
                  <path d="M 100 110 C 70 80 40 65 20 70 C 35 95 65 115 100 110 Z" />
                  <path d="M 100 110 C 130 80 160 65 180 70 C 165 95 135 115 100 110 Z" />
                  <path d="M 10 130 Q 55 115 100 130 T 190 130" strokeWidth="3" fill="none" />
                  <path d="M 25 145 Q 65 132 100 145 T 175 145" strokeWidth="2.5" fill="none" />
                  <circle cx="45" cy="35" r="4" fill="#065f46" />
                  <circle cx="65" cy="20" r="4" fill="#065f46" />
                  <circle cx="135" cy="20" r="4" fill="#065f46" />
                  <circle cx="155" cy="35" r="4" fill="#065f46" />
                </g>
              </svg>
            </div>

            {/* Content Container (z-index 1 for sharp text clarity over watermark) */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* 1. Authentic Reference 100-Taka Header Artwork (Compact max-height) */}
              <div
                style={{
                  border: '1.5px solid #065f46',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  backgroundColor: '#eef7f2',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  marginBottom: '8px',
                }}
              >
                <img
                  src={EXACT_STAMP_HEADER_BASE64}
                  alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার - ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '220px',
                    display: 'block',
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* 2. Authentic Serial Row Under Header Matching Reference Image */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 4px',
                  marginBottom: '6px',
                  fontSize: '17px',
                  fontWeight: 'bold',
                  color: '#374151',
                  fontFamily: "'Tiro Bangla', serif",
                }}
              >
                <div>গঙ ৩৭৩১১০১</div>
                <div style={{ fontSize: '15px', color: '#065f46', fontWeight: 600 }}>
                  ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প
                </div>
              </div>

              {/* 3. Sub-header Legal Banner */}
              <div
                style={{
                  backgroundColor: '#065f46',
                  color: '#fdf8e7',
                  padding: '6px 12px',
                  borderRadius: '3px',
                  textAlign: 'center',
                  marginBottom: '10px',
                  fontSize: '16.5px',
                  fontWeight: 600,
                }}
              >
                গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প
              </div>

              {/* 4. Metadata Row: Serial Number & Date */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '16px',
                  color: '#065f46',
                  fontWeight: 600,
                  paddingBottom: '6px',
                  borderBottom: '1.5px solid rgba(6, 95, 70, 0.35)',
                  marginBottom: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#78716c', fontWeight: 'normal' }}>দলিল নং:</span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      backgroundColor: '#ecfdf5',
                      color: '#064e3b',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      border: '1px solid #6ee7b7',
                      fontSize: '15.5px',
                    }}
                  >
                    {serialNumber}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#78716c', fontWeight: 'normal' }}>তারিখ:</span>
                  <span style={{ color: '#1c1917', fontWeight: 'bold' }}>{dateBengali}</span>
                </div>
              </div>

              {/* 5. Document Title */}
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                <h1
                  style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#065f46',
                    display: 'inline-block',
                    borderBottom: '2.5px solid #065f46',
                    paddingBottom: '3px',
                    margin: 0,
                  }}
                >
                  ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
                </h1>
                <p style={{ fontSize: '14.5px', color: '#57534e', marginTop: '3px', fontStyle: 'italic', margin: '3px 0 0 0' }}>
                  (বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)
                </p>
              </div>

              {/* 6. Legal Preamble */}
              <div
                style={{
                  fontSize: '16.5px',
                  lineHeight: 1.5,
                  color: '#292524',
                  textAlign: 'justify',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: '1px solid #e7e5e4',
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  marginBottom: '10px',
                }}
              >
                আমি,{' '}
                {hasName ? (
                  <strong style={{ color: '#0c0a09', textDecoration: 'underline', textDecorationColor: '#065f46', textUnderlineOffset: '3px' }}>
                    {displayName}
                  </strong>
                ) : (
                  <span style={{ color: '#a8a29e', fontStyle: 'italic', borderBottom: '1px dashed #a8a29e', padding: '0 6px' }}>
                    [এখানে আপনার নাম প্রদর্শিত হবে]
                  </span>
                )}{' '}
                {displayNickname && <span style={{ color: '#047857', fontWeight: 600 }}>{displayNickname}</span>}, 
                সজ্ঞানে ও সুস্থ মস্তিষ্কে এই মর্মে অঙ্গীকার করিতেছি যে, ২০২৬ সালে আমি নানাবিধ গুরুতর অথচ মজার অপরাধ 
                করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে ক্ষমা প্রার্থনাপূর্বক নিম্নোক্ত শপথসমূহ গ্রহণ করিলাম:
              </div>

              {/* 7. Section 1: 2026 Sins */}
              <div
                style={{
                  padding: sectionPadding,
                  borderRadius: '6px',
                  border: '1px solid #fde68a',
                  backgroundColor: 'rgba(255, 251, 235, 0.95)',
                  marginBottom: '10px',
                  fontSize: itemFontSize,
                  lineHeight: itemLineHeight,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 'bold',
                    color: '#451a03',
                    fontSize: '16.5px',
                    borderBottom: '1px solid #fde68a',
                    paddingBottom: '4px',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ color: '#b45309' }}>১.</span>
                  <span>২০২৬ সালের ক্ষমাপ্রার্থনাকৃত অপরাধসমূহ (পাপের খতিয়ান):</span>
                </div>
                {sins.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: listGap }}>
                    {sins.map((sin, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontWeight: 'bold', color: '#92400e', flexShrink: 0, fontSize: '15px' }}>
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span style={{ color: '#1c1917' }}>{sin}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#78716c', fontStyle: 'italic', fontSize: '14.5px', margin: 0 }}>
                    (কোনো নির্দিষ্ট পাপ নির্বাচন করা হয়নি)
                  </p>
                )}
              </div>

              {/* 8. Section 2: 2027 Pledges */}
              <div
                style={{
                  padding: sectionPadding,
                  borderRadius: '6px',
                  border: '1px solid #a7f3d0',
                  backgroundColor: 'rgba(236, 253, 245, 0.95)',
                  marginBottom: '10px',
                  fontSize: itemFontSize,
                  lineHeight: itemLineHeight,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 'bold',
                    color: '#064e3b',
                    fontSize: '16.5px',
                    borderBottom: '1px solid #a7f3d0',
                    paddingBottom: '4px',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ color: '#047857' }}>২.</span>
                  <span>২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথনামা):</span>
                </div>
                {pledges.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: listGap }}>
                    {pledges.map((pledge, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontWeight: 'bold', color: '#065f46', flexShrink: 0, fontSize: '15px' }}>
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span style={{ color: '#1c1917' }}>{pledge}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#78716c', fontStyle: 'italic', fontSize: '14.5px', margin: 0 }}>
                    (কোনো নির্দিষ্ট শপথ নির্বাচন করা হয়নি)
                  </p>
                )}
              </div>

              {/* 9. Penalty Clause */}
              <div
                style={{
                  padding: '9px 13px',
                  borderRadius: '6px',
                  border: '1px solid #fecaca',
                  backgroundColor: 'rgba(254, 242, 242, 0.95)',
                  color: '#1c1917',
                  fontSize: '15px',
                  lineHeight: 1.42,
                  marginBottom: '10px',
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#991b1b' }}>দণ্ডবিধি ও জরিমানা শর্ত: </span>
                <span>{penaltyFeast || 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।'}</span>
              </div>

              {/* 10. Official Ratification Seal and Signatures Area */}
              <div
                style={{
                  borderTop: '1.5px solid #d6d3d1',
                  paddingTop: '10px',
                  position: 'relative',
                  marginTop: '10px',
                }}
              >
                {/* Official Circular Red Seal (86px x 86px, compact & crisp) */}
                <div
                  style={{
                    position: 'absolute',
                    right: '20px',
                    top: '-24px',
                    zIndex: 10,
                    transform: 'rotate(-10deg)',
                    filter: 'drop-shadow(0 2px 4px rgba(220, 38, 38, 0.22))',
                  }}
                >
                  <div
                    style={{
                      width: '86px',
                      height: '86px',
                      borderRadius: '50%',
                      border: '2.5px dashed #dc2626',
                      padding: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(254, 242, 242, 0.65)',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        border: '1.5px solid #dc2626',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '1px',
                      }}
                    >
                      <span style={{ fontSize: '8.5px', fontWeight: 'bold', color: '#b91c1c' }}>
                        ★ গণ আদালত ★
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 900, color: '#dc2626', lineHeight: 1.15 }}>
                        সত্যায়িত ও<br />অনুমোদিত
                      </span>
                      <span style={{ fontSize: '8.5px', fontFamily: 'monospace', color: '#b91c1c', fontWeight: 'bold', marginTop: '1px' }}>
                        ২০২৬-২০২৭
                      </span>
                    </div>
                  </div>
                </div>

                {/* Signatures */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '15.5px' }}>
                  <div>
                    <div style={{ height: '28px', display: 'flex', alignItems: 'flex-end' }}>
                      <span style={{ color: '#78716c', fontSize: '14.5px', fontStyle: 'italic', fontFamily: 'serif' }}>
                        (বিবেক ও বন্ধুমহল)
                      </span>
                    </div>
                    <div style={{ borderTop: '1.5px solid #a8a29e', paddingTop: '3px', color: '#57534e' }}>
                      <p style={{ fontWeight: 600, color: '#1c1917', fontSize: '15.5px', margin: 0 }}>সাক্ষী ও জামিনদার</p>
                      <p style={{ fontSize: '13px', color: '#78716c', margin: '2px 0 0 0' }}>বিজ্ঞ বন্ধু আদালত</p>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ height: '28px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                      <span style={{ color: '#065f46', fontWeight: 'bold', fontFamily: 'serif', fontSize: '17px', borderBottom: '1.5px solid #065f46', paddingBottom: '2px' }}>
                        {displayName || 'স্বাক্ষর'}
                      </span>
                    </div>
                    <div style={{ borderTop: '1.5px solid #a8a29e', paddingTop: '3px', color: '#57534e' }}>
                      <p style={{ fontWeight: 600, color: '#1c1917', fontSize: '15.5px', margin: 0 }}>হলফকারী / অপরাধীর স্বাক্ষর</p>
                      <p style={{ fontSize: '13px', color: '#78716c', margin: '2px 0 0 0' }}>
                        {displayNickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 11. Authentic Slogan from Reference Image */}
              <div style={{ borderTop: '1.5px solid #d6d3d1', paddingTop: '8px', marginTop: '10px', textAlign: 'center' }}>
                <p style={{ fontSize: '17.5px', fontWeight: 600, color: '#374151', fontStyle: 'italic', margin: 0, fontFamily: "'Tiro Bangla', serif" }}>
                  “দেশপ্রেমের শপথ নিন, দুর্নীতিকে বিদায় দিন”
                </p>
              </div>

              {/* 12. Bottom Watermark Link */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '13.5px',
                  color: '#6b7280',
                  opacity: 0.9,
                  marginTop: '6px',
                }}
              >
                <span>গণ-মজা ও অঙ্গীকার দলিল • ২০২৬-২০২৭</span>
                <span style={{ fontFamily: 'monospace', color: '#065f46', fontWeight: 'bold' }}>{appUrl}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

StampPaperHD.displayName = 'StampPaperHD';
