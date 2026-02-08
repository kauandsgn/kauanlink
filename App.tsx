import React from 'react';
import Background from './components/Background';
import ProfileHeader from './components/ProfileHeader';
import SocialButton from './components/SocialButton';
import { PROFILE_DATA, SOCIAL_LINKS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-white relative">
      <Background />
      
      <main className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-xl flex flex-col items-center z-10">
          
          <ProfileHeader data={PROFILE_DATA} />

          <div className="w-full flex flex-col items-center space-y-4 mt-4">
            {SOCIAL_LINKS.map((link, index) => (
              <SocialButton 
                key={link.id} 
                link={link} 
                index={index} 
              />
            ))}
          </div>

          <footer className="mt-16 text-zinc-600 text-xs animate-fade-in" style={{ animationDelay: '0.8s' }}>
            © {new Date().getFullYear()} {PROFILE_DATA.name}. All rights reserved.
          </footer>

        </div>
      </main>
    </div>
  );
};

export default App;