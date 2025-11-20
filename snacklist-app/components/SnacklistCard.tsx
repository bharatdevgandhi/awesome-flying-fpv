'use client';

import Link from 'next/link';
import { Snacklist } from '@/types';

interface SnacklistCardProps {
  snacklist: Snacklist;
  onDelete?: (id: string) => void;
}

export default function SnacklistCard({ snacklist, onDelete }: SnacklistCardProps) {
  const total = snacklist.snacks.reduce((sum, snack) => sum + snack.price, 0);
  const itemCount = snacklist.snacks.length;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <Link href={`/lists/${snacklist.id}`}>
          <h3 className="text-xl font-bold text-gray-800 hover:text-yellow-600 transition-colors cursor-pointer">
            {snacklist.name}
          </h3>
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(snacklist.id)}
            className="text-red-500 hover:text-red-700 transition-colors"
            title="Delete list"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>

      <div className="text-gray-600 mb-4">
        <p>{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
        <p className="text-2xl font-bold text-green-600 mt-2">Total: ₹{total.toFixed(2)}</p>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/lists/${snacklist.id}`}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded text-center transition-colors"
        >
          View List
        </Link>
        <button
          onClick={() => {
            const shareUrl = `${window.location.origin}/lists/${snacklist.id}`;
            navigator.clipboard.writeText(shareUrl);
            alert('Link copied to clipboard!');
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
          title="Share list"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>

      <p className="text-xs text-gray-400 mt-3">
        Created {new Date(snacklist.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
