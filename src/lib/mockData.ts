import { User, Tweet, Comment, MockData } from '@/types';

// Mock data loading
let mockData: MockData | null = null;

export async function loadMockData(): Promise<MockData> {
  if (!mockData) {
    const response = await fetch('/mock-data.json');
    mockData = await response.json();
  }
  return mockData;
}

export async function getUsers(): Promise<User[]> {
  const data = await loadMockData();
  return data.users;
}

export async function getUserById(id: string): Promise<User | null> {
  const users = await getUsers();
  return users.find(user => user.id === id) || null;
}

export async function getUserByUsername(username: string): Promise<User | null> {
  const users = await getUsers();
  return users.find(user => user.username === username) || null;
}

export async function getTweets(): Promise<Tweet[]> {
  const data = await loadMockData();
  return data.tweets.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function getTweetById(id: string): Promise<Tweet | null> {
  const tweets = await getTweets();
  return tweets.find(tweet => tweet.id === id) || null;
}

export async function getTweetsByUserId(userId: string): Promise<Tweet[]> {
  const tweets = await getTweets();
  return tweets.filter(tweet => tweet.userId === userId);
}

export async function getCommentsByTweetId(tweetId: string): Promise<Comment[]> {
  const tweet = await getTweetById(tweetId);
  return tweet ? tweet.comments : [];
}

// In a real app, these would make API calls
export async function createTweet(userId: string, content: string): Promise<Tweet> {
  const newTweet: Tweet = {
    id: Date.now().toString(),
    userId,
    content,
    timestamp: new Date().toISOString(),
    likes: 0,
    retweets: 0,
    comments: []
  };

  if (mockData) {
    mockData.tweets.unshift(newTweet);
  }

  return newTweet;
}

export async function likeTweet(tweetId: string): Promise<void> {
  if (mockData) {
    const tweet = mockData.tweets.find(t => t.id === tweetId);
    if (tweet) {
      tweet.likes += 1;
    }
  }
}

export async function retweetTweet(tweetId: string): Promise<void> {
  if (mockData) {
    const tweet = mockData.tweets.find(t => t.id === tweetId);
    if (tweet) {
      tweet.retweets += 1;
    }
  }
}

export async function addComment(tweetId: string, userId: string, content: string): Promise<Comment> {
  const newComment: Comment = {
    id: Date.now().toString(),
    userId,
    content,
    timestamp: new Date().toISOString(),
    likes: 0
  };

  if (mockData) {
    const tweet = mockData.tweets.find(t => t.id === tweetId);
    if (tweet) {
      tweet.comments.push(newComment);
    }
  }

  return newComment;
}

export async function getUserTweets(userId: string): Promise<Tweet[]> {
  const tweets = await getTweets();
  return tweets.filter(tweet => tweet.userId === userId);
}
