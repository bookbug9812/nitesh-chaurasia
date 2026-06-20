import { Award } from 'lucide-react';

export default function StatsRow() {
  return (
    <div className="w-full px-4 py-1 mb-0">
      {/* Using CSS Grid - 5 columns: item | divider | item | divider | item */}
      <div 
        className="w-full"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr',
          alignItems: 'center',
          gap: '0px',
        }}
      >
        {/* Rating - Column 1 */}
        <div className="flex flex-col items-center justify-center" style={{ height: '44px' }}>
          <div className="flex items-center gap-0.5" style={{ height: '18px' }}>
            <span className="text-[14px] font-normal text-[#202124]">4.9</span>
            <span className="text-[12px] font-normal text-[#202124]">★</span>
          </div>
          <span className="text-[11px] font-normal text-[#5f6368]" style={{ height: '14px', marginTop: '2px' }}>Rating</span>
        </div>

        {/* Divider - Column 2 */}
        <div className="w-px h-7 bg-gray-300 mx-2"></div>

        {/* Downloads - Column 3 */}
        <div className="flex flex-col items-center justify-center" style={{ height: '44px' }}>
          <span className="text-[14px] font-normal text-[#202124]" style={{ height: '18px', display: 'flex', alignItems: 'center' }}>1M+</span>
          <span className="text-[11px] font-normal text-[#5f6368]" style={{ height: '14px', marginTop: '2px' }}>Downloads</span>
        </div>

        {/* Divider - Column 4 */}
        <div className="w-px h-7 bg-gray-300 mx-2"></div>

        {/* Editor's Choice - Column 5 */}
        <div className="flex flex-col items-center justify-center" style={{ height: '44px' }}>
          <div style={{ height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Award className="w-[16px] h-[16px] text-[#202124]" strokeWidth={2} />
          </div>
          <span className="text-[11px] font-normal text-[#5f6368] whitespace-nowrap" style={{ height: '14px', marginTop: '2px' }}>Editor's choice</span>
        </div>
      </div>
    </div>
  );
}