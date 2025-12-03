import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function AppHero({
  children,
  subtitle,
  title,
}: {
  children?: React.ReactNode;
  subtitle?: React.ReactNode;
  title?: React.ReactNode;
}) {
  return (
    <div className="flex flex-row justify-center py-8 md:py-12 rounded-lg">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-gray-900 shadow-lg rounded-lg overflow-hidden relative">
          <div className="px-6 py-4 bg-gray-200 dark:bg-gray-800 relative">
            {/* Cassette "window" */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-gray-300 dark:bg-gray-700 rounded-t-md border-b-4 border-gray-400 dark:border-gray-600 flex items-center justify-between px-4">
                <div className="w-12 h-12 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
                <div className="w-1/2 h-4 bg-gray-800 dark:bg-gray-900 rounded-full"></div>
                <div className="w-12 h-12 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>
            </div>

            <div className="mt-24 text-center">
              {typeof title === 'string' ? <h1 className="text-4xl font-bold text-gray-800 dark:text-white">{title}</h1> : title}
              {typeof subtitle === 'string' ? <p className="pt-2 pb-4 text-gray-600 dark:text-gray-300">{subtitle}</p> : subtitle}
            </div>
          </div>

          {/* Cassette "label" area for inputs */}
          <div className="bg-white dark:bg-gray-300 p-6 rounded-b-lg">
            <div className="w-full h-full border-2 border-dashed border-gray-400 dark:border-gray-500 rounded-md p-4">
              {children}
            </div>
          </div>

           {/* Screws */}
           <div className="absolute top-2 left-2 w-4 h-4 bg-gray-500 rounded-full"></div>
           <div className="absolute top-2 right-2 w-4 h-4 bg-gray-500 rounded-full"></div>
           <div className="absolute bottom-2 left-2 w-4 h-4 bg-gray-500 rounded-full"></div>
           <div className="absolute bottom-2 right-2 w-4 h-4 bg-gray-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
