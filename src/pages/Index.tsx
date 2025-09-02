import React from 'react';
import Sidebar from '@/components/Sidebar';
import RewardRequestForm from '@/components/RewardRequestForm';

const Index = () => {
  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      <div className="flex-1">
        <RewardRequestForm />
      </div>
    </div>
  );
};

export default Index;