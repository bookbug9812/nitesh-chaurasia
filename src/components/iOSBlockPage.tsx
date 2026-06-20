export default function IOSBlockPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex flex-col items-center justify-center p-6 text-center">
      {/* Android Icon */}
      <div className="mb-8">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="#3DDC84" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-24 h-24"
        >
          <path d="M5 16V9a7 7 0 0 1 14 0v7" />
          <rect x="3" y="16" width="18" height="6" rx="2" />
          <circle cx="8" cy="6" r="1" fill="#3DDC84" />
          <circle cx="16" cy="6" r="1" fill="#3DDC84" />
          <path d="M4 4L6 6" />
          <path d="M20 4L18 6" />
        </svg>
      </div>

      {/* Main Message */}
      <h1 className="text-3xl font-bold text-white mb-4">
        Android Only
      </h1>
      
      <p className="text-lg text-gray-300 mb-6 max-w-sm">
        यह App सिर्फ <span className="text-[#3DDC84] font-semibold">Android</span> devices के लिए उपलब्ध है।
      </p>

      <p className="text-base text-gray-400 mb-8 max-w-sm">
        This app is only available for <span className="text-[#3DDC84] font-semibold">Android</span> devices.
      </p>

      {/* Info Box */}
      <div className="bg-gray-800/50 rounded-xl p-6 max-w-sm border border-gray-700">
        <div className="flex items-center justify-center gap-2 mb-3">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#ef4444" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-5 h-5"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span className="text-red-400 font-semibold">iOS Not Supported</span>
        </div>
        <p className="text-sm text-gray-400">
          iPhone और iPad पर यह app काम नहीं करेगा। कृपया Android phone से access करें।
        </p>
      </div>

      {/* Footer */}
      <p className="text-xs text-gray-500 mt-8">
        © 2024 Video Call Service - Android Exclusive
      </p>
    </div>
  );
}