import React from 'react';
import { ProfileData } from '../types';

interface ProfileHeaderProps {
  data: ProfileData;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ data }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-4 mb-8 animate-fade-in">
      {/* Avatar Container with Glow */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-30 group-hover:opacity-50 blur transition duration-500"></div>
        <img
          src={data.avatarUrl}
          alt={data.name}
          className="relative w-32 h-32 rounded-full object-cover border-2 border-zinc-800 shadow-2xl"
        />
      </div>

      <div className="space-y-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          {data.name}
        </h1>
        <h2 className="text-xl text-zinc-300 font-medium">
          {data.role}
        </h2>
        <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
          {data.description}
        </p>
      </div>
    </div>
  );
};

export default ProfileHeader;