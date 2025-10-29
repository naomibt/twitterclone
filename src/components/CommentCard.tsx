'use client';

import { Comment } from '@/types';
import { getUserById } from '@/lib/mockData';
import { useEffect, useState } from 'react';

interface CommentCardProps {
  comment: Comment;
}

export default function CommentCard({ comment }: CommentCardProps) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const userData = await getUserById(comment.userId);
        setUser(userData);
      } catch (error) {
        console.error('Failed to load user:', error);
      }
    }

    loadUser();
  }, [comment.userId]);

  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const commentDate = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - commentDate.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return commentDate.toLocaleDateString();
  };

  if (!user) {
    return (
      <div className="flex space-x-3 animate-pulse">
        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex space-x-3">
      <img
        src={user.avatar}
        alt={`${user.displayName} avatar`}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex items-center space-x-1">
          <span className="font-semibold text-gray-900 dark:text-white text-sm">
            {user.displayName}
          </span>
          <span className="text-gray-500 dark:text-gray-400 text-sm">
            @{user.username}
          </span>
          <span className="text-gray-500 dark:text-gray-400">·</span>
          <span className="text-gray-500 dark:text-gray-400 text-sm">
            {formatTimestamp(comment.timestamp)}
          </span>
        </div>
        <p className="text-gray-900 dark:text-white text-sm mt-1">
          {comment.content}
        </p>
        <div className="flex items-center space-x-4 mt-2">
          <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors duration-200 text-xs">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>{comment.likes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
