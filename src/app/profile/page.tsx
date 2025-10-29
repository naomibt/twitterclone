import { notFound } from 'next/navigation';
import { getUserByUsername, getUserTweets } from '@/lib/mockData';
import ProfileHeader from '@/components/ProfileHeader';
import TweetFeed from '@/components/TweetFeed';

interface ProfilePageProps {
  searchParams: { username?: string };
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const username = searchParams.username || 'johndoe'; // Default to first user

  const user = await getUserByUsername(username);
  if (!user) {
    notFound();
  }

  const userTweets = await getUserTweets(user.id);

  return (
    <div className="max-w-2xl mx-auto">
      <ProfileHeader user={user} tweetCount={userTweets.length} />
      <TweetFeed userId={user.id} />
    </div>
  );
}
