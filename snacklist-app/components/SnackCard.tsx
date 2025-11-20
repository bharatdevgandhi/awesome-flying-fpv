'use client';

import { Snack } from '@/types';
import Image from 'next/image';

interface SnackCardProps {
  snack: Snack;
  onRemove?: (id: string) => void;
}

export default function SnackCard({ snack, onRemove }: SnackCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-100">
        {snack.imageUrl && snack.imageUrl !== '/placeholder-snack.png' ? (
          <Image
            src={snack.imageUrl}
            alt={snack.name}
            fill
            className="object-contain p-4"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{snack.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-green-600">₹{snack.price.toFixed(2)}</span>
        </div>
        <div className="flex gap-2">
          <a
            href={snack.blinkitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded text-center transition-colors"
          >
            Buy Now
          </a>
          {onRemove && (
            <button
              onClick={() => onRemove(snack.id)}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors"
              title="Remove from list"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
