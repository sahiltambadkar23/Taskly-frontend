import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState({ name: '', bio: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await api.get('/profile');
      setProfile(res.data);
      setEditing({ name: res.data.name || '', bio: res.data.bio || '' });
    } catch (err) {
      console.error(err);
      setError('Failed to load profile');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.put('/profile', editing);
      setProfile(res.data);
      setMsg('Profile saved!');
      setTimeout(() => setMsg(''), 2000);
    } catch (err) {
      console.error(err);
      setError('Failed to save profile');
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-700">
        {error ? error : 'Loading...'}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-6 flex justify-center">
        <div className="w-full max-w-lg">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
            Your Profile
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-center">
              {error}
            </div>
          )}
          {msg && (
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4 text-center">
              {msg}
            </div>
          )}

          <form
            onSubmit={save}
            className="bg-white p-6 rounded-xl shadow-md space-y-4 transition-transform hover:scale-[1.01]"
          >
            <label className="block">
              <span className="text-gray-700 font-medium mb-1">Name</span>
              <input
                value={editing.name}
                onChange={(e) =>
                  setEditing((s) => ({ ...s, name: e.target.value }))
                }
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </label>

            <label className="block">
              <span className="text-gray-700 font-medium mb-1">Bio</span>
              <textarea
                value={editing.bio}
                onChange={(e) =>
                  setEditing((s) => ({ ...s, bio: e.target.value }))
                }
                placeholder="A short bio..."
                rows={4}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </label>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold shadow-md transition transform hover:scale-105"
            >
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
