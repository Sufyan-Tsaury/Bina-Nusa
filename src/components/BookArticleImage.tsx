'use client';

import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface BookArticleImageProps {
  src: string;
  alt: string;
  caption: string;
  visualGuide: string;
}

export default function BookArticleImage({
  src,
  alt,
  caption,
  visualGuide,
}: BookArticleImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="my-5 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs">
      {!hasError ? (
        <div className="aspect-video w-full bg-slate-100 overflow-hidden">
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-video w-full bg-gradient-to-br from-[#081236] via-[#0F215C] to-[#162D7A] text-white p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-sky-200">
              <ImageIcon className="w-3.5 h-3.5" />
              Slot Ilustrasi Artikel
            </span>
            <span className="text-[11px] font-mono text-emerald-300 bg-black/30 px-2.5 py-1 rounded-md">
              public{src}
            </span>
          </div>

          <div className="my-auto py-2">
            <p className="text-sm sm:text-base font-bold text-white">{alt}</p>
            <p className="mt-1.5 text-xs sm:text-sm text-sky-100/90 leading-relaxed">
              {visualGuide}
            </p>
          </div>

          <div className="text-[11px] text-sky-200/80 border-t border-white/15 pt-2 flex items-center justify-between">
            <span>Rekomendasi ukuran: 1200 x 675 piksel</span>
            <span>Format: .webp</span>
          </div>
        </div>
      )}

      <figcaption className="px-4 py-2.5 text-xs text-slate-600 bg-white border-t border-slate-100 leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}