import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data since YouTube API requires API key
const mockVideos = [
  {
    id: '1',
    title: 'Building a YouTube Clone with React',
    thumbnail: 'https://via.placeholder.com/320x180',
    channel: 'Code Master',
    views: '150K',
    timestamp: '2 days ago',
    likes: '12K'
  },
  {
    id: '2',
    title: 'Learn React in 1 Hour',
    thumbnail: 'https://via.placeholder.com/320x180',
    channel: 'React Pro',
    views: '500K',
    timestamp: '1 week ago',
    likes: '25K'
  },
  {
    id: '3',
    title: 'Tailwind CSS Crash Course',
    thumbnail: 'https://via.placeholder.com/320x180',
    channel: 'CSS Wizard',
    views: '300K',
    timestamp: '3 days ago',
    likes: '18K'
  },
  {
    id: '4',
    title: 'Firebase Authentication Tutorial',
    thumbnail: 'https://via.placeholder.com/320x180',
    channel: 'Firebase Expert',
    views: '200K',
    timestamp: '5 days ago',
    likes: '15K'
  }
];

function Home() {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API call
    setVideos(mockVideos);
  }, []);

  const handleVideoClick = (videoId) => {
    navigate(`/video/${videoId}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Recommended Videos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map(video => (
          <div 
            key={video.id}
            className="cursor-pointer transform hover:scale-105 transition duration-200"
            onClick={() => handleVideoClick(video.id)}
          >
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="mt-2">
              <h3 className="font-semibold line-clamp-2">{video.title}</h3>
              <p className="text-gray-600 text-sm">{video.channel}</p>
              <div className="flex text-gray-600 text-sm">
                <span>{video.views} views</span>
                <span className="mx-1">•</span>
                <span>{video.timestamp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;