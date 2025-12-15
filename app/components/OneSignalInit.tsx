'use client';

import { useEffect } from 'react';
import OneSignal from 'react-onesignal';

interface CustomLinkPromptOptions {
  customlink: {
    enabled: boolean;
    style: 'button' | 'link';
    size: 'small' | 'medium' | 'large';
    color: {
      button: string;
      text: string;
    };
    text: {
      subscribe: string;
      unsubscribe: string;
    };
    unsubscribeEnabled: boolean;
  };
}

export default function OneSignalInit() {
  useEffect(() => {
    OneSignal.init({
      appId: 'c78671ca-6d42-4d5b-98c1-f0775e95d0f4',
      promptOptions: {
        customlink: {
          enabled: true,
          style: 'button',
          size: 'medium',
          color: {
            button: '#E12D30',
            text: '#FFFFFF',
          },
          text: {
            subscribe: 'Subscribe to MLB News',
            unsubscribe: 'Unsubscribe from push notifications',
          },
          unsubscribeEnabled: true,
        },
      } as CustomLinkPromptOptions,
    });
  }, []);

  return null;
}

