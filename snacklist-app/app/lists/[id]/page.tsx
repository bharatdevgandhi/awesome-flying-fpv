'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Snacklist } from '@/types';
import SnackCard from '@/components/SnackCard';
import AddSnackForm from '@/components/AddSnackForm';
import Link from 'next/link';

export default function SnacklistPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [snacklist, setSnacklist] = useState<Snacklist | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSnacklist();
  }, [resolvedParams.id]);

  const fetchSnacklist = async () => {
    try {
      const response = await fetch(`/api/snacklists/${resolvedParams.id}`);
      if (response.ok) {
        const data = await response.json();
        setSnacklist(data);
      } else if (response.status === 404) {
        alert('Snacklist not found');
        router.push('/');
      }
    } catch (error) {
      console.error('Failed to fetch snacklist:', error);
    } finally {
      setLoading(false);
    }
  };

  const addSnack = async (url: string) => {
    try {
      // First, scrape the product from Blinkit
      const scrapeResponse = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!scrapeResponse.ok) {
        const error = await scrapeResponse.json();
        throw new Error(error.error || 'Failed to fetch product from Blinkit');
      }

      const product = await scrapeResponse.json();

      // Then, add the snack to the snacklist
      const addResponse = await fetch(`/api/snacklists/${resolvedParams.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_snack',
          snack: {
            ...product,
            blinkitUrl: url,
          },
        }),
      });

      if (addResponse.ok) {
        await fetchSnacklist();
      } else {
        throw new Error('Failed to add snack to list');
      }
    } catch (error) {
      throw error;
    }
  };

  const removeSnack = async (snackId: string) => {
    try {
      const response = await fetch(`/api/snacklists/${resolvedParams.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'remove_snack',
          snackId,
        }),
      });

      if (response.ok) {
        await fetchSnacklist();
      }
    } catch (error) {
      console.error('Failed to remove snack:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!snacklist) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-700">Snacklist not found</h2>
        <Link href="/" className="text-yellow-600 hover:underline mt-4 inline-block">
          Go back home
        </Link>
      </div>
    );
  }

  const total = snacklist.snacks.reduce((sum, snack) => sum + snack.price, 0);

  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-yellow-600 hover:underline inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all lists
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{snacklist.name}</h1>
            <p className="text-gray-600">
              {snacklist.snacks.length} {snacklist.snacks.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1">Total</div>
            <div className="text-3xl font-bold text-green-600">₹{total.toFixed(2)}</div>
          </div>
        </div>
        <button
          onClick={() => {
            const shareUrl = `${window.location.origin}/lists/${resolvedParams.id}`;
            navigator.clipboard.writeText(shareUrl);
            alert('Share link copied to clipboard!');
          }}
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded inline-flex items-center gap-2 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share this list
        </button>
      </div>

      <AddSnackForm onAdd={addSnack} />

      {snacklist.snacks.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <div className="text-6xl mb-4">🍪</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No snacks yet!</h3>
          <p className="text-gray-500">Add your first snack from Blinkit using the form above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {snacklist.snacks.map((snack) => (
            <SnackCard key={snack.id} snack={snack} onRemove={removeSnack} />
          ))}
        </div>
      )}
    </div>
  );
}
