import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Heart, MessageCircle, Repeat2, Share2, Bell, Search, Menu } from 'lucide-react';

export default function ForYouPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('for-you');

  const posts = [
    {
      id: 1,
      author: 'EcoWarriors',
      username: '@sustaintainers',
      title: 'Exploring the Latest in Sustainable Living',
      content: 'Discover innovative approaches to sustainable lifestyles and eco-friendly habits! From renewable energy solutions to zero-waste tips, join the conversation and share your ideas.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
      likes: '1.2k',
      comments: 245,
      shares: 189,
      isLarge: true
    },
    {
      id: 2,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
      likes: 876,
      comments: 123,
      shares: 98
    },
    {
      id: 3,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=600&q=80',
      likes: 678,
      comments: 125,
      shares: 88
    },
    {
      id: 4,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=600&q=80',
      likes: 876,
      comments: 123,
      shares: 76
    },
    {
      id: 5,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
      likes: 912,
      comments: 123,
      shares: 96
    },
    {
      id: 6,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=600&q=80',
      likes: 876,
      comments: 123,
      shares: 98
    },
    {
      id: 7,
      author: 'Go Padel',
      username: '@padelchampions',
      title: 'Discovering the Excitement of Padel',
      content: 'Experience the fun of padel, a unique mix of tennis and squash. With its fast-paced rallies and modern court designs, perfect for all skill levels.',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
      likes: 876,
      comments: 123,
      shares: 98
    }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Top Navigation */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-black rounded-sm transform -skew-x-12"></div>
                  <span className="text-xl font-bold">ConnectHub</span>
                </div>
                
                <nav className="hidden md:flex items-center gap-6">
                  <a href="/home" className="text-gray-700 hover:text-black font-medium">Home</a>
                  <a href="/explore" className="text-gray-700 hover:text-black font-medium">Explore</a>
                  <a href="/notifications" className="text-gray-700 hover:text-black font-medium">Notifications</a>
                  <a href="/messages" className="text-gray-700 hover:text-black font-medium">Messages</a>
                </nav>
              </div>

              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <Bell className="w-5 h-5 text-gray-600" />
                </button>
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-6">For You Page</h1>
            
            {/* Tabs */}
            <div className="flex gap-8 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('for-you')}
                className={`pb-4 px-2 font-semibold transition-colors relative ${
                  activeTab === 'for-you' ? 'text-black' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                For you
                {activeTab === 'for-you' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black rounded-t"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('following')}
                className={`pb-4 px-2 font-semibold transition-colors relative ${
                  activeTab === 'following' ? 'text-black' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Following
                {activeTab === 'following' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black rounded-t"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`pb-4 px-2 font-semibold transition-colors relative ${
                  activeTab === 'events' ? 'text-black' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Events
                {activeTab === 'events' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black rounded-t"></div>
                )}
              </button>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <div
                key={post.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${
                  index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                {/* Post Image */}
                <div className={`relative ${index === 0 ? 'h-96' : 'h-48'}`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Post Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-semibold text-gray-900">{post.author}</p>
                      <p className="text-sm text-gray-500">{post.username}</p>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold mb-2">{post.title}</h3>
                  <p className={`text-gray-600 mb-4 ${index === 0 ? 'line-clamp-3' : 'line-clamp-2'}`}>
                    {post.content}
                  </p>

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 text-gray-600">
                    <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
                      <Repeat2 className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.shares}</span>
                    </button>
                    <button className="ml-auto hover:text-purple-500 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}