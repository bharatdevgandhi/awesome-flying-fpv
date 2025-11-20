'use client';

import { useEffect, useState } from 'react';
import { Snacklist } from '@/types';
import SnacklistCard from '@/components/SnacklistCard';

export default function Home() {
  const [snacklists, setSnacklists] = useState<Snacklist[]>([]);
  const [loading, setLoading] = useState(true);
  const [newListName, setNewListName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchSnacklists();
  }, []);

  const fetchSnacklists = async () => {
    try {
      const response = await fetch('/api/snacklists');
      const data = await response.json();
      setSnacklists(data);
    } catch (error) {
      console.error('Failed to fetch snacklists:', error);
    } finally {
      setLoading(false);
    }
  };

  const createSnacklist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListName.trim()) return;

    setCreating(true);
    try {
      const response = await fetch('/api/snacklists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newListName }),
      });

      if (response.ok) {
        setNewListName('');
        await fetchSnacklists();
      }
    } catch (error) {
      console.error('Failed to create snacklist:', error);
    } finally {
      setCreating(false);
    }
  };

  const deleteSnacklist = async (id: string) => {
    if (!confirm('Are you sure you want to delete this snacklist?')) return;

    try {
      const response = await fetch(`/api/snacklists/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchSnacklists();
      }
    } catch (error) {
      console.error('Failed to delete snacklist:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Create a New Snacklist</h2>
        <form onSubmit={createSnacklist} className="flex gap-3">
          <input
            type="text"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            placeholder="Enter list name (e.g., Movie Night Snacks)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
            disabled={creating}
          />
          <button
            type="submit"
            disabled={creating}
            className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            {creating ? 'Creating...' : 'Create List'}
          </button>
        </form>
      </div>

      <h2 className="text-2xl font-bold mb-6">Your Snacklists</h2>

      {snacklists.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <div className="text-6xl mb-4">🍿</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No snacklists yet!</h3>
          <p className="text-gray-500">Create your first snacklist to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {snacklists.map((snacklist) => (
            <SnacklistCard
              key={snacklist.id}
              snacklist={snacklist}
              onDelete={deleteSnacklist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
