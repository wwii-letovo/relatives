interface StGeorgeRibbonProps {
  className?: string;
  vertical?: boolean;
}

export function StGeorgeRibbon({ className = "", vertical = false }: StGeorgeRibbonProps) {
  return (
    <div className={`${className} ${vertical ? 'w-12 h-full' : 'h-12 w-full'}`}>
      <div className={`w-full h-full ${vertical ? 'flex flex-col' : 'flex'}`}>
        <div className="flex-1 bg-black"></div>
        <div className="flex-1 bg-orange-500"></div>
        <div className="flex-1 bg-black"></div>
        <div className="flex-1 bg-orange-500"></div>
        <div className="flex-1 bg-black"></div>
      </div>
    </div>
  );
}
