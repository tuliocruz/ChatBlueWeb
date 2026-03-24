import React from 'react';

const ChatListSkeleton: React.FC = () => (
  <div className="animate-pulse px-3 py-3 flex items-center gap-3">
    <div className="w-12 h-12 rounded-full bg-muted shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="flex justify-between">
        <div className="h-3.5 bg-muted rounded w-28" />
        <div className="h-3 bg-muted rounded w-10" />
      </div>
      <div className="h-3 bg-muted rounded w-40" />
    </div>
  </div>
);

export const ChatListSkeletons: React.FC = () => (
  <>
    {Array.from({ length: 7 }).map((_, i) => (
      <ChatListSkeleton key={i} />
    ))}
  </>
);

export default ChatListSkeleton;
