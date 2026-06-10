import React from 'react';
import { FolderSearch } from 'lucide-react';

interface EmptyStateProps {
  message: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-primary-bg/30 rounded-card border border-dashed border-border-light">
      <div className="text-primary-light mb-4">
        {icon || <FolderSearch className="w-16 h-16" />}
      </div>
      <p className="text-lg text-text-muted font-medium">{message}</p>
    </div>
  );
};
