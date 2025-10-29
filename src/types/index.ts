export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  joinDate: string;
  location: string;
}

export interface Comment {
  id: string;
  userId: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface Tweet {
  id: string;
  userId: string;
  content: string;
  timestamp: string;
  likes: number;
  retweets: number;
  comments: Comment[];
}

export interface MockData {
  users: User[];
  tweets: Tweet[];
}
