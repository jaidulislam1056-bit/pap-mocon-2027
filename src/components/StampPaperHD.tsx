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

    // Adjust font size and padding dynamically based on item count so it always fits 1920px perfectly
    const totalItems = sins.length + pledges.length;
    const isDense = totalItems > 6;
    const itemFontSize = isDense ? '18px' : '20px';
    const itemLineHeight = isDense ? 1.35 : 1.45;
    const sectionPadding = isDense ? '12px 18px' : '15px 20px';
    const listGap = isDense ? '6px' : '8px';

    return (
      <div
        ref={ref}
        id="stamp-916-hd-node"
        style={{
          width: '1080px',
          height: '1920px',
          maxHeight: '1920px',
          boxSizing: 'border-box',
          fontFamily: "'Tiro Bangla', 'Hind Siliguri', serif",
          backgroundColor: '#f6f4e6',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.75) 0%, rgba(246, 244, 230, 0.45) 100%),
            radial-gradient(rgba(6, 95, 70, 0.035) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '100% 100%, 20px 20px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Authentic Center Watermark of Bangladesh Government Non-Judicial Stamp */}
        <div
          style={{
            position: 'absolute',
            top: '52%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '560px',
            height: '560px',
            pointerEvents: 'none',
            opacity: 0.06,
            zIndex: 0,
          }}
        >
          <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none" stroke="#065f46">
            <circle cx="200" cy="200" r="185" strokeWidth="4" />
            <circle cx="200" cy="200" r="172" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="200" cy="200" r="135" strokeWidth="2" />
            <path id="hd-watermark-curve-top" d="M 65 200 A 135 135 0 0 1 335 200" fill="none" />
            <path id="hd-watermark-curve-bottom" d="M 335 200 A 135 135 0 0 1 65 200" fill="none" />
            <text fill="#065f46" fontSize="22" fontWeight="bold" letterSpacing="4">
              <textPath href="#hd-watermark-curve-top" startOffset="50%" textAnchor="middle">
                গণপ্রজাতন্ত্রী বাংলাদেশ
              </textPath>
            </text>
            <text fill="#065f46" fontSize="18" fontWeight="bold" letterSpacing="6">
              <textPath href="#hd-watermark-curve-bottom" startOffset="50%" textAnchor="middle">
                ★ সরকার ★
              </textPath>
            </text>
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

        {/* Outer Authentic Legal Double Border */}
        <div
          style={{
            border: '4px solid #065f46',
            padding: '8px',
            boxSizing: 'border-box',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              border: '2px solid #047857',
              padding: '20px 28px',
              boxSizing: 'border-box',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            {/* Corner Ornaments */}
            <div style={{ position: 'absolute', top: '6px', left: '10px', color: '#065f46', fontSize: '18px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', top: '6px', right: '10px', color: '#065f46', fontSize: '18px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', bottom: '6px', left: '10px', color: '#065f46', fontSize: '18px', fontWeight: 'bold' }}>❖</div>
            <div style={{ position: 'absolute', bottom: '6px', right: '10px', color: '#065f46', fontSize: '18px', fontWeight: 'bold' }}>❖</div>

            {/* Top Section */}
            <div>
              {/* Reference Bangladesh 100-Taka Stamp Header Artwork */}
              <div
                style={{
                  border: '2px solid #065f46',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  backgroundColor: '#eef7f2',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                  marginBottom: '10px',
                }}
              >
                <img
                  src={EXACT_STAMP_HEADER_BASE64}
                  alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার - ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '280px',
                    display: 'block',
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* Authentic Serial Row Matching Reference Image */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 6px',
                  marginBottom: '8px',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#374151',
                  fontFamily: "'Tiro Bangla', serif",
                  letterSpacing: '0.08em',
                }}
              >
                <div>গঙ ৩৭৩১১০১</div>
                <div style={{ fontSize: '17px', color: '#065f46', fontWeight: 600 }}>
                  ১০০ টাকার নন-জুডিশিয়াল স্ট্যাম্প
                </div>
              </div>

              {/* Sub-header Legal Banner */}
              <div
                style={{
                  backgroundColor: '#065f46',
                  color: '#fdf8e7',
                  padding: '9px 16px',
                  borderRadius: '4px',
                  textAlign: 'center',
                  marginBottom: '12px',
                  fontSize: '19px',
                  letterSpacing: '0.05em',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                গণ-মজা ও বর্ষশেষ অঙ্গীকার দলিল • নন-জুডিশিয়াল ডিজিটাল স্ট্যাম্প
              </div>

              {/* Metadata Row: Serial Number & Date */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '20px',
                  color: '#065f46',
                  fontWeight: 600,
                  paddingBottom: '8px',
                  borderBottom: '2px solid rgba(6, 95, 70, 0.4)',
                  marginBottom: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#78716c', fontWeight: 'normal' }}>দলিল নং:</span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      backgroundColor: '#ecfdf5',
                      color: '#064e3b',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      border: '1.5px solid #6ee7b7',
                      fontSize: '19px',
                    }}
                  >
                    {serialNumber}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#78716c', fontWeight: 'normal' }}>তারিখ:</span>
                  <span style={{ color: '#1c1917', fontWeight: 'bold' }}>{dateBengali}</span>
                </div>
              </div>

              {/* Document Title */}
              <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                <h1
                  style={{
                    fontSize: '30px',
                    fontWeight: 'bold',
                    color: '#065f46',
                    display: 'inline-block',
                    borderBottom: '3px solid #065f46',
                    paddingBottom: '4px',
                    margin: 0,
                  }}
                >
                  ২০২৬-এর পাপ মোচন ও ২০২৭-এর শপথপত্র
                </h1>
                <p style={{ fontSize: '17px', color: '#57534e', marginTop: '4px', fontStyle: 'italic', margin: '4px 0 0 0' }}>
                  (বিজ্ঞ বিবেক, বন্ধুমহল ও বিবেকের আদালতের এজলাস)
                </p>
              </div>

              {/* Legal Preamble */}
              <div
                style={{
                  fontSize: '20px',
                  lineHeight: 1.55,
                  color: '#292524',
                  textAlign: 'justify',
                  padding: '14px 18px',
                  borderRadius: '8px',
                  border: '1px solid #e7e5e4',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  marginBottom: '14px',
                }}
              >
                আমি,{' '}
                {hasName ? (
                  <strong style={{ color: '#0c0a09', textDecoration: 'underline', textDecorationColor: '#065f46', textUnderlineOffset: '4px' }}>
                    {displayName}
                  </strong>
                ) : (
                  <span style={{ color: '#a8a29e', fontStyle: 'italic', borderBottom: '1px dashed #a8a29e', padding: '0 8px' }}>
                    [এখানে আপনার নাম প্রদর্শিত হবে]
                  </span>
                )}{' '}
                {displayNickname && <span style={{ color: '#047857', fontWeight: 600 }}>{displayNickname}</span>}, 
                সজ্ঞানে ও সুস্থ মস্তিষ্কে এই মর্মে অঙ্গীকার করিতেছি যে, ২০২৬ সালে আমি নানাবিধ গুরুতর অথচ মজার অপরাধ 
                করিয়াছি। অতঃপর নতুন বছর ২০২৭-এর প্রাক্কালে ক্ষমা প্রার্থনাপূর্বক নিম্নোক্ত শপথসমূহ গ্রহণ করিলাম:
              </div>

              {/* Section 1: 2026 Sins */}
              <div
                style={{
                  padding: sectionPadding,
                  borderRadius: '8px',
                  border: '1px solid #fde68a',
                  backgroundColor: 'rgba(255, 251, 235, 0.95)',
                  marginBottom: '12px',
                  fontSize: itemFontSize,
                  lineHeight: itemLineHeight,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 'bold',
                    color: '#451a03',
                    fontSize: '20px',
                    borderBottom: '1px solid #fde68a',
                    paddingBottom: '6px',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ color: '#b45309' }}>১.</span>
                  <span>২০২৬ সালের ক্ষমাপ্রার্থনাকৃত অপরাধসমূহ (পাপের খতিয়ান):</span>
                </div>
                {sins.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: listGap }}>
                    {sins.map((sin, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontWeight: 'bold', color: '#92400e', flexShrink: 0, fontSize: '18px' }}>
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span>{sin}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#78716c', fontStyle: 'italic', fontSize: '17px', margin: 0 }}>
                    (কোনো নির্দিষ্ট পাপ নির্বাচন করা হয়নি)
                  </p>
                )}
              </div>

              {/* Section 2: 2027 Pledges */}
              <div
                style={{
                  padding: sectionPadding,
                  borderRadius: '8px',
                  border: '1px solid #a7f3d0',
                  backgroundColor: 'rgba(236, 253, 245, 0.95)',
                  marginBottom: '12px',
                  fontSize: itemFontSize,
                  lineHeight: itemLineHeight,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 'bold',
                    color: '#064e3b',
                    fontSize: '20px',
                    borderBottom: '1px solid #a7f3d0',
                    paddingBottom: '6px',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ color: '#047857' }}>২.</span>
                  <span>২০২৭ সালের পবিত্র ও অলঙ্ঘনীয় সংকল্প (শপথনামা):</span>
                </div>
                {pledges.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: listGap }}>
                    {pledges.map((pledge, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontWeight: 'bold', color: '#065f46', flexShrink: 0, fontSize: '18px' }}>
                          ({toBengaliNumber(idx + 1)})
                        </span>
                        <span>{pledge}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#78716c', fontStyle: 'italic', fontSize: '17px', margin: 0 }}>
                    (কোনো নির্দিষ্ট শপথ নির্বাচন করা হয়নি)
                  </p>
                )}
              </div>

              {/* Penalty Clause */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #fecaca',
                  backgroundColor: 'rgba(254, 242, 242, 0.95)',
                  color: '#1c1917',
                  fontSize: '19px',
                  lineHeight: 1.45,
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#991b1b' }}>দণ্ডবিধি ও জরিমানা শর্ত: </span>
                <span>{penaltyFeast || 'শপথ ভঙ্গ করিলে বন্ধুমহলে কাচ্চি বিরিয়ানি খাওয়াইতে বাধ্য থাকিব।'}</span>
              </div>
            </div>

            {/* Bottom Section: Seal, Signatures, Slogan & Watermark */}
            <div>
              {/* Signatures & Seal Container */}
              <div
                style={{
                  borderTop: '2px solid #d6d3d1',
                  paddingTop: '14px',
                  position: 'relative',
                  marginTop: '14px',
                }}
              >
                {/* Official Circular Red Seal (108px x 108px) */}
                <div
                  style={{
                    position: 'absolute',
                    right: '28px',
                    top: '-28px',
                    zIndex: 10,
                    transform: 'rotate(-12deg)',
                    filter: 'drop-shadow(0 3px 6px rgba(220, 38, 38, 0.25))',
                  }}
                >
                  <div
                    style={{
                      width: '108px',
                      height: '108px',
                      borderRadius: '50%',
                      border: '3px dashed #dc2626',
                      padding: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(254, 242, 242, 0.6)',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        border: '2px solid #dc2626',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '2px',
                      }}
                    >
                      <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#b91c1c', letterSpacing: '0.05em' }}>
                        ★ গণ আদালত ★
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: 900, color: '#dc2626', lineHeight: 1.15 }}>
                        সত্যায়িত ও<br />অনুমোদিত
                      </span>
                      <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#b91c1c', fontWeight: 'bold', marginTop: '2px' }}>
                        ২০২৬-২০২৭
                      </span>
                    </div>
                  </div>
                </div>

                {/* Signatures */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '19px' }}>
                  <div>
                    <div style={{ height: '34px', display: 'flex', alignItems: 'flex-end' }}>
                      <span style={{ color: '#78716c', fontSize: '18px', fontStyle: 'italic', fontFamily: 'serif' }}>
                        (বিবেক ও বন্ধুমহল)
                      </span>
                    </div>
                    <div style={{ borderTop: '1.5px solid #a8a29e', paddingTop: '4px', color: '#57534e' }}>
                      <p style={{ fontWeight: 600, color: '#1c1917', fontSize: '19px', margin: 0 }}>সাক্ষী ও জামিনদার</p>
                      <p style={{ fontSize: '16px', color: '#78716c', margin: '2px 0 0 0' }}>বিজ্ঞ বন্ধু আদালত</p>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ height: '34px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                      <span style={{ color: '#065f46', fontWeight: 'bold', fontFamily: 'serif', fontSize: '21px', borderBottom: '2px solid #065f46', paddingBottom: '2px' }}>
                        {displayName || 'স্বাক্ষর'}
                      </span>
                    </div>
                    <div style={{ borderTop: '1.5px solid #a8a29e', paddingTop: '4px', color: '#57534e' }}>
                      <p style={{ fontWeight: 600, color: '#1c1917', fontSize: '19px', margin: 0 }}>হলফকারী / অপরাধীর স্বাক্ষর</p>
                      <p style={{ fontSize: '16px', color: '#78716c', margin: '2px 0 0 0' }}>
                        {displayNickname ? nickname : 'সজ্ঞানে স্বাক্ষরিত'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exact Authentic Slogan from Reference Image */}
              <div style={{ borderTop: '1.5px solid #d6d3d1', paddingTop: '10px', marginTop: '14px', textAlign: 'center' }}>
                <p style={{ fontSize: '22px', fontWeight: 600, color: '#374151', fontStyle: 'italic', margin: 0, fontFamily: "'Tiro Bangla', serif" }}>
                  “দেশপ্রেমের শপথ নিন, দুর্নীতিকে বিদায় দিন”
                </p>
              </div>

              {/* Bottom Watermark */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '17px',
                  color: '#6b7280',
                  opacity: 0.9,
                  marginTop: '8px',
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
