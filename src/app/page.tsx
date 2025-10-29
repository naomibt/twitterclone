import TweetComposer from '@/components/TweetComposer';
import TweetFeed from '@/components/TweetFeed';

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Page Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 p-4">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Home</h1>
      </div>

      {/* Tweet Composer */}
      <TweetComposer />

      {/* Tweet Feed */}
      <TweetFeed />
    </div>
  );
}
