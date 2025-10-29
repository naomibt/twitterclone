import { User } from '@/types';

interface ProfileHeaderProps {
  user: User;
  tweetCount: number;
}

export default function ProfileHeader({ user, tweetCount }: ProfileHeaderProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      {/* Cover Photo */}
      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 relative">
        <div className="absolute -bottom-16 left-4">
          <img
            src={user.avatar}
            alt={`${user.displayName} profile`}
            className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800"
          />
        </div>
      </div>

      {/* Profile Actions */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex justify-end mb-4">
          <button className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
            Edit profile
          </button>
        </div>

        {/* User Info */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {user.displayName}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            @{user.username}
          </p>
        </div>

        {/* Bio */}
        <div className="mb-4">
          <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
            {user.bio}
          </p>
          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{user.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex space-x-6 text-sm">
          <div>
            <span className="font-semibold text-gray-900 dark:text-white">{user.following.toLocaleString()}</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">Following</span>
          </div>
          <div>
            <span className="font-semibold text-gray-900 dark:text-white">{user.followers.toLocaleString()}</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">Followers</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        <button className="flex-1 py-4 px-4 text-center font-semibold text-gray-900 dark:text-white border-b-2 border-blue-500">
          Tweets
          <span className="ml-1 text-gray-500 dark:text-gray-400">{tweetCount}</span>
        </button>
        <button className="flex-1 py-4 px-4 text-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
          Replies
        </button>
        <button className="flex-1 py-4 px-4 text-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
          Media
        </button>
        <button className="flex-1 py-4 px-4 text-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
          Likes
        </button>
      </div>
    </div>
  );
}
