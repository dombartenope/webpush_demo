'use client';

import { useEffect, useState } from 'react';
import OneSignal from 'react-onesignal';
import Image from 'next/image';

type SubscriptionState = 'loading' | 'not-subscribed' | 'subscribed-no-tag' | 'fully-subscribed';

interface TeamSubscribeButtonProps {
  teamName: string;
  tagKey: string;
  logoSrc: string;
  buttonColor: string;
  buttonHoverColor: string;
}

export default function TeamSubscribeButton({
  teamName,
  tagKey,
  logoSrc,
  buttonColor,
  buttonHoverColor,
}: TeamSubscribeButtonProps) {
  const [state, setState] = useState<SubscriptionState>('loading');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const checkSubscriptionStatus = async () => {
      try {
        // Wait a moment for OneSignal to initialize
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const optedIn = OneSignal.User.PushSubscription.optedIn;
        
        if (optedIn) {
          // User is subscribed to push
          setState('subscribed-no-tag');
        } else {
          setState('not-subscribed');
        }
      } catch (error) {
        console.error('Error checking subscription status:', error);
        setState('not-subscribed');
      }
    };

    checkSubscriptionStatus();

    // Listen for subscription changes
    const handleChange = (event: { current: { optedIn: boolean } }) => {
      if (event.current.optedIn) {
        setState('subscribed-no-tag');
      } else {
        setState('not-subscribed');
      }
    };

    OneSignal.User.PushSubscription.addEventListener('change', handleChange);

    return () => {
      OneSignal.User.PushSubscription.removeEventListener('change', handleChange);
    };
  }, []);

  const handleClick = async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      if (state === 'not-subscribed') {
        // User hasn't subscribed yet - request permission
        await OneSignal.Notifications.requestPermission();
        
        // After permission granted, add the tag
        const optedIn = OneSignal.User.PushSubscription.optedIn;
        if (optedIn) {
          OneSignal.User.addTag(tagKey, 'true');
          setState('fully-subscribed');
        }
      } else if (state === 'subscribed-no-tag') {
        // User is already subscribed, just add the tag
        OneSignal.User.addTag(tagKey, 'true');
        setState('fully-subscribed');
      }
    } catch (error) {
      console.error('Error during subscription flow:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (state === 'loading') {
    return (
      <div className="flex items-center gap-4 px-8 py-4 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse">
        <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-5 w-48 bg-gray-300 dark:bg-gray-600 rounded"></div>
      </div>
    );
  }

  if (state === 'fully-subscribed') {
    return (
      <div className="flex items-center gap-4 px-8 py-4 rounded-xl bg-green-600 text-white">
        <Image
          src={logoSrc}
          alt={`${teamName} Logo`}
          width={48}
          height={48}
          className="rounded"
        />
        <span className="font-semibold text-lg">✓ Subscribed to {teamName} News</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isProcessing}
      style={{ 
        backgroundColor: buttonColor,
      }}
      className="flex items-center gap-4 px-8 py-4 rounded-xl 
                 text-white font-semibold text-lg transition-all duration-200 
                 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                 shadow-lg hover:shadow-xl"
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = buttonHoverColor}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = buttonColor}
    >
      <Image
        src={logoSrc}
        alt={`${teamName} Logo`}
        width={48}
        height={48}
        className="rounded"
      />
      <span>
        {isProcessing 
          ? 'Processing...' 
          : `Subscribe to ${teamName} News`
        }
      </span>
    </button>
  );
}

