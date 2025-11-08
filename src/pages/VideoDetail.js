import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const mockVideoDetails = {
  '1': {
    id: '1',
    title: 'Building a YouTube Clone with React',
    description: 'Learn how to build a YouTube clone using React, Firebase, and Tailwind CSS. This tutorial covers everything from authentication to video playback.',
    views: '150K',
    likes: '12K',
    timestamp: '2 days ago',
    videoUrl: 'dQw4w9WgXcQ' // Example YouTube video ID
  },
  '2': {
    id: '2',
    title: 'Learn React in 1 Hour',
    description: 'Quick React tutorial covering all the fundamentals you need to know to get started with React development.',
    views: '500K',
    likes: '25K',
    timestamp: '1 week ago',
    videoUrl: 'dQw4w9WgXcQ'
  }
};

const mockSuggestions = [
  {
    id: '3',
    title: 'Tailwind CSS Crash Course',
    thumbnail: 'https://via.placeholder.com/160x90',
    channel: 'CSS Wizard',
    views: '300K',
    timestamp: '3 days ago'
  },
  {
    id: '4',
    title: 'Firebase Authentication Tutorial',
    thumbnail: 'https://via.placeholder.com/160x90',
    channel: 'Firebase Expert',
    views: '200K',
    timestamp: '5 days ago'
  }
];

function VideoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [suggestedVideos, setSuggestedVideos] = useState([]);

  useEffect(() => {
    // Simulate API call
    setVideo(mockVideoDetails[id]);
    setSuggestedVideos(mockSuggestions);
  }, [id]);

  const handleSuggestionClick = (videoId) => {
    navigate(`/video/${videoId}`);
  };

  if (!video) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 flex flex-col lg:flex-row">
      {/* Main Video */}
      <div className="lg:w-2/3">
        <div className="bg-black rounded-lg overflow-hidden">
          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${video.videoUrl}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        <div className="mt-4">
          <h1 className="text-xl font-bold">{video.title}</h1>
          <div className="flex justify-between items-center mt-2">
            <div className="text-gray-600">
              <span>{video.views} views</span>
              <span className="mx-2">•</span>
              <span>{video.timestamp}</span>
            </div>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-1">
                <span>👍</span>
                <span>{video.likes}</span>
              </button>
              <button className="flex items-center space-x-1">
                <span>👎</span>
              </button>
              <button className="flex items-center space-x-1">
                <span>📤</span>
                <span>Share</span>
              </button>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <h3 className="font-semibold">Description</h3>
            <p className="mt-2 text-gray-700">{video.description}</p>
          </div>
        </div>
      </div>

      {/* Suggested Videos Sidebar */}
      <div className="lg:w-1/3 lg:pl-6 mt-6 lg:mt-0">
        <h2 className="font-bold mb-4">Suggested Videos</h2>
        <div className="space-y-4">
          {suggestedVideos.map(suggestedVideo => (
            <div 
              key={suggestedVideo.id}
              className="flex cursor-pointer hover:bg-gray-100 p-2 rounded"
              onClick={() => handleSuggestionClick(suggestedVideo.id)}
            >
              <img 
                src={suggestedVideo.thumbnail} 
                alt={suggestedVideo.title}
                className="w-40 h-24 object-cover rounded"
              />
              <div className="ml-3">
                <h4 className="font-semibold text-sm line-clamp-2">{suggestedVideo.title}</h4>
                <p className="text-gray-600 text-xs">{suggestedVideo.channel}</p>
                <div className="text-gray-600 text-xs">
                  <span>{suggestedVideo.views} views</span>
                  <span className="mx-1">•</span>
                  <span>{suggestedVideo.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VideoDetail;