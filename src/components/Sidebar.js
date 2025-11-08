import React from 'react';

function Sidebar() {
  const menuItems = [
    { icon: '🏠', text: 'Home' },
    { icon: '🔥', text: 'Trending' },
    { icon: '📺', text: 'Subscriptions' },
    { icon: '📚', text: 'Library' },
    { icon: '📜', text: 'History' },
    { icon: '⏰', text: 'Watch Later' },
    { icon: '👍', text: 'Liked Videos' }
  ];

  return (
    <aside className="w-64 bg-white h-screen shadow-sm p-4">
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button className="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-gray-100">
                <span className="text-xl">{item.icon}</span>
                <span>{item.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;