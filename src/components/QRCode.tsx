import React from 'react';
import { BASE_T } from './Shared';

export function QRCode({ data, size=180 }: {data: string, size?: number}) {
  if (!data) return null;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
      <div style={{ background:"#fff", padding:10, borderRadius:14, border:`1px solid ${BASE_T.border}`, boxShadow:BASE_T.shadow }}>
        <img src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}&margin=8`}
          alt="QR" width={size} height={size} style={{ display:"block", borderRadius:6 }}
          onError={(e: any)=>{ e.target.style.display="none"; }}/>
      </div>
    </div>
  );
}
