import React from 'react';

interface MenuProps {
  onBack: () => void;
  onNext: () => void;
  onSelect: (page: string) => void;
}

export default function MenuPage({ onBack, onNext, onSelect }: MenuProps) {
  return (
    <div className="content-wrapper">
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h1 className="gift-title">اختاري <span>مفاجأة رأس السنة</span></h1>
        <p className="description">دوسي على أي ذكرى تشوفيها</p>
      </div>

      {/* شبكة الاختيار بـ 4 مربعات */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(2, 1fr)', 
        gap: '12px', 
        width: '100%', 
        maxWidth: '360px',
        marginBottom: '1.5rem' 
      }}>
        {/* 1. شجرة رأس السنة */}
        <div 
          onClick={() => onSelect('tree')}
          className="polaroid-card"
          style={{ cursor: 'pointer', textAlign: 'center', padding: '15px 10px' }}
        >
          <span style={{ fontSize: '1.8rem' }}>🎄</span>
          <p style={{ color: '#fbbf24', marginTop: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>شجرة العام الجديد</p>
        </div>
        
        {/* 2. الرسالة */}
        <div 
          onClick={() => onSelect('message')}
          className="polaroid-card"
          style={{ cursor: 'pointer', textAlign: 'center', padding: '15px 10px' }}
        >
          <span style={{ fontSize: '1.8rem' }}>💌</span>
          <p style={{ color: '#fbbf24', marginTop: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>الرسالة الخاصة</p>
        </div>

        {/* 3. الصور / Moments */}
        <div 
          onClick={() => onSelect('moments')}
          className="polaroid-card"
          style={{ cursor: 'pointer', textAlign: 'center', padding: '15px 10px' }}
        >
          <span style={{ fontSize: '1.8rem' }}>📸</span>
          <p style={{ color: '#fbbf24', marginTop: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>لحظات الشتاء</p>
        </div>

        {/* 4. الأغنية */}
        <div 
          onClick={() => onSelect('song')}
          className="polaroid-card"
          style={{ cursor: 'pointer', textAlign: 'center', padding: '15px 10px' }}
        >
          <span style={{ fontSize: '1.8rem' }}>🎵</span>
          <p style={{ color: '#fbbf24', marginTop: '8px', fontWeight: 'bold', fontSize: '0.9rem' }}>أغنية العام الجديد</p>
        </div>
      </div>

      {/* أزرار السابق والتالي */}
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button className="btn-secondary" onClick={onBack} style={{ margin: 0 }}>
          السابق ←
        </button>
        <button className="btn-primary" onClick={onNext}>
          التالي →
        </button>
      </div>
    </div>
  );
}