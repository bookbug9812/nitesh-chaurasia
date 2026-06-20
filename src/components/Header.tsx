export default function Header() {
  return (
    <div className="px-4 pt-6 pb-4">
      <div className="flex items-center gap-4">
        {/* App Icon - larger size for mobile */}
        <img
          src="https://pure-chats.b-cdn.net/pure/logo.png"
          alt="Video Call Service"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shadow-md object-cover flex-shrink-0"
        />

        {/* App Info - left aligned */}
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#202124] leading-tight">
              Video Call Service
            </h1>
            {/* Blue Verified Badge - smaller for proper look */}
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/662241/2026-01-01/04ec9c9d-e578-47fe-a3df-6280e199fe7f.png"
              alt="Verified"
              className="w-5 h-5 sm:w-5 sm:h-5 flex-shrink-0"
            />
          </div>

          <p className="text-base sm:text-lg text-[#db2777] font-medium leading-tight">FRND</p>

          <p className="text-sm text-[#5f6368] leading-tight">
            Contains ads · In-app purchases
          </p>
        </div>
      </div>
    </div>
  );
}