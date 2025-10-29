'use client';

import { useEffect, useState } from 'react';
import { Tweet, User } from '@/types';
import { getTweets, getUserById, getUserTweets } from '@/lib/mockData';
import TweetCard from './TweetCard';

interface TweetFeedProps {
  userId?: string;
}

export default function TweetFeed({ userId }: TweetFeedProps) {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [users, setUsers] = useState<Record<string, User>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeed() {
      try {
        let tweetData: Tweet[];

        if (userId) {
          // Load tweets for a specific user
          tweetData = await getUserTweets(userId);
        } else {
          // Load all tweets for home feed
          tweetData = await getTweets();
        }

        setTweets(tweetData);

        // Load user data for each tweet
        const userMap: Record<string, User> = {};
        for (const tweet of tweetData) {
          if (!userMap[tweet.userId]) {
            const user = await getUserById(tweet.userId);
            if (user) {
              userMap[tweet.userId] = user;
            }
          }
        }
        setUsers(userMap);
      } catch (error) {
        console.error('Failed to load tweets:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFeed();
  }, [userId]);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-2 text-gray-500">Loading tweets...</p>
      </div>
    );
  }

  if (tweets.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">No tweets to display</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {tweets.map((tweet) => (
        <TweetCard
          key={tweet.id}
          tweet={tweet}
          user={users[tweet.userId]}
        />
      ))}
    </div>
  );
}
