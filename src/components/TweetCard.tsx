'use client';

import { useState } from 'react';
import { Tweet, User, Comment } from '@/types';
import { likeTweet, retweetTweet, addComment } from '@/lib/mockData';
import CommentCard from './CommentCard';

interface TweetCardProps {
  tweet: Tweet;
  user: User;
}

export default function TweetCard({ tweet, user }: TweetCardProps) {
  const [likes, setLikes] = useState(tweet.likes);
  const [retweets, setRetweets] = useState(tweet.retweets);
  const [comments, setComments] = useState<Comment[]>(tweet.comments);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLiking, setIsLiking] = useState(false);
  const [isRetweeting, setIsRetweeting] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);

  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const tweetDate = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - tweetDate.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return tweetDate.toLocaleDateString();
  };

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);
    try {
      await likeTweet(tweet.id);
      setLikes(likes + 1);
    } catch (error) {
      console.error('Failed to like tweet:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleRetweet = async () => {
    if (isRetweeting) return;
    setIsRetweeting(true);
    try {
      await retweetTweet(tweet.id);
      setRetweets(retweets + 1);
    } catch (error) {
      console.error('Failed to retweet:', error);
    } finally {
      setIsRetweeting(false);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || isCommenting) return;

    setIsCommenting(true);
    try {
      const comment = await addComment(tweet.id, '1', newComment.trim());
      setComments([...comments, comment]);
      setNewComment('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setIsCommenting(false);
    }
  };

  return (
    <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200">
      <div className="flex space-x-3">
        {/* Avatar */}
        <img
          src={user.avatar}
          alt={`${user.displayName} avatar`}
          className="w-12 h-12 rounded-full flex-shrink-0"
        />

        {/* Tweet Content */}
        <div className="flex-1 min-w-0">
          {/* User Info */}
          <div className="flex items-center space-x-1">
            <span className="font-semibold text-gray-900 dark:text-white truncate">
              {user.displayName}
            </span>
            <span className="text-gray-500 dark:text-gray-400 truncate">
              @{user.username}
            </span>
            <span className="text-gray-500 dark:text-gray-400">·</span>
            <span className="text-gray-500 dark:text-gray-400">
              {formatTimestamp(tweet.timestamp)}
            </span>
          </div>

          {/* Tweet Text */}
          <p className="text-gray-900 dark:text-white mt-1 whitespace-pre-wrap">
            {tweet.content}
          </p>

          {/* Tweet Actions */}
          <div className="flex items-center justify-between max-w-md mt-3">
            {/* Comment */}
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200 group"
            >
              <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-sm">{comments.length}</span>
            </button>

            {/* Retweet */}
            <button
              onClick={handleRetweet}
              disabled={isRetweeting}
              className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors duration-200 group"
            >
              <div className="p-2 rounded-full group-hover:bg-green-50 dark:group-hover:bg-green-900/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <span className="text-sm">{retweets}</span>
            </button>

            {/* Like */}
            <button
              onClick={handleLike}
              disabled={isLiking}
              className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors duration-200 group"
            >
              <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-sm">{likes}</span>
            </button>

            {/* Share */}
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200 group">
              <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </div>
            </button>
          </div>

          {/* Comments Section */}
          {showComments && (
            <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
              {/* Add Comment */}
              <form onSubmit={handleComment} className="mb-4">
                <div className="flex space-x-3">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                    alt="Your avatar"
                    className="w-8 h-8 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Tweet your reply"
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!newComment.trim() || isCommenting}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg font-medium transition-colors duration-200"
                  >
                    {isCommenting ? 'Posting...' : 'Reply'}
                  </button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-3">
                {comments.map((comment) => (
                  <CommentCard key={comment.id} comment={comment} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
