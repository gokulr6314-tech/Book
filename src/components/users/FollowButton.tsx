import React from 'react';
import { UserCheck, UserPlus } from 'lucide-react';
import { useBoook } from '@/store/BoookContext';
import { Button } from '@/components/common/Button';

interface FollowButtonProps {
  userId: string;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
}

export const FollowButton: React.FC<FollowButtonProps> = ({
  userId,
  size = 'sm',
  fullWidth = false,
}) => {
  const { currentUser, isFollowing, toggleFollow } = useBoook();
  if (userId === currentUser.id) return null;

  const following = isFollowing(userId);

  return (
    <Button
      variant={following ? 'outline' : 'primary'}
      size={size}
      fullWidth={fullWidth}
      onClick={() => toggleFollow(userId)}
      leftIcon={
        following ? <UserCheck className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />
      }
    >
      {following ? 'Following' : 'Follow'}
    </Button>
  );
};
