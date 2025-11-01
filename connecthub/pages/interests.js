import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Search } from 'lucide-react';

export default function Interests() {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const interests = [
    { id: 'padel', name: 'Padel', icon: '🎾', color: 'from-green-400 to-green-200' },
    { id: 'badminton', name: 'Badminton', icon: '🏸', color: 'from-gray-400 to-gray-200' },
    { id: 'travel', name: 'Travel', icon: '✈️', color: 'from-blue-400 to-blue-200' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️', color: 'from-purple-400 to-pink-200' },
    { id: 'fitness', name: 'Fitness', icon: '🏃', color: 'from-teal-700 to-teal-500' },
    { id: 'pilates', name: 'Pilates & Yoga', icon: '🧘', color: 'from-amber-200 to-amber-100' },
    { id: 'cooking', name: 'Cooking', icon: '🍳', color: 'from-green-300 to-green-200' },
    { id: 'photography', name: 'Photography', icon: '📸', color: 'from-amber-300 to-amber-100' },
    { id: 'gaming', name: 'Gaming', icon: '🎮', color: 'from-teal-600 to-teal-700' },
    { id: 'movies', name: 'Movies', icon: '🎬', color: 'from-gray-800 to-gray-900' },
  ];

  const toggleInterest = (id) => {
    setSelectedInterests((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleGetStarted = () => {
    console.log('Selected interests:', selectedInterests);
    // Navigate to dashboard or home page
    router.push('/dashboard');
  };

  const filteredInterests = interests.filter((interest) =>
    interest.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-sm transform -skew-x-12"></div>
          <span className="text-xl font-bold">ConnectHub</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">What are you interested in?</h1>
          <p className="text-gray-600 text-lg">
            Choose your interests to get personalized content.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {filteredInterests.map((interest) => (
            <button
              key={interest.id}
              onClick={() => toggleInterest(interest.id)}
              className={`
                relative rounded-2xl overflow-hidden aspect-square
                transition-all duration-200 transform hover:scale-105
                ${selectedInterests.includes(interest.id) ? 'ring-4 ring-purple-600' : ''}
              `}
            >
              <div className={`w-full h-full bg-gradient-to-br ${interest.color} flex flex-col items-center justify-center p-6`}>
                <div className="text-5xl mb-3">{interest.icon}</div>
                <span className="text-lg font-semibold text-gray-800">
                  {interest.name}
                </span>
              </div>
              {selectedInterests.includes(interest.id) && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Get Started Button */}
        <div className="text-center">
          <button
            onClick={handleGetStarted}
            disabled={selectedInterests.length === 0}
            className={`
              px-12 py-4 rounded-lg font-semibold text-lg
              transition-all duration-200
              ${selectedInterests.length > 0
                ? 'bg-purple-600 text-white hover:bg-purple-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            Get Started
          </button>
          {selectedInterests.length > 0 && (
            <p className="mt-4 text-gray-600">
              {selectedInterests.length} interest{selectedInterests.length > 1 ? 's' : ''} selected
            </p>
          )}
        </div>
      </main>
    </div>
  );
}