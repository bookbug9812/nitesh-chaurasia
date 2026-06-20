import { Button } from '@/components/ui/button';
import { useState } from 'react';
import InstallModal from './InstallModal';
import { trackEvent } from '@/lib/tracker';

export default function InstallButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="px-4 py-1">
        <Button
          size="sm"
          className="w-full bg-[#4a2532] text-white text-sm font-medium py-2 px-4 rounded-lg mt-1 hover:bg-[#5c2f3f] transition-colors"
          onClick={() => { setIsModalOpen(true); trackEvent('install_click'); }}
        >
          Install
        </Button>
      </div>
      
      <InstallModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}