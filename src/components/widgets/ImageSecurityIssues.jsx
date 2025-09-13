const BarSegment = ({ label, value, color, width }) => (
    <div style={{ width: `${width}%`, backgroundColor: color }} className="h-full flex items-center justify-center text-white text-xs font-bold transition-all duration-300">
        <div className="flex flex-col text-center">
            <span>{label}</span>
            <span>({value})</span>
        </div>
    </div>
);

const ImageSecurityIssues = () => {
    const data = {
        total: 2,
        critical: 2,
        high: 2,
        // Assuming a total of 10 for visual representation
        totalVisual: 10
    };

    const criticalWidth = (data.critical / data.totalVisual) * 100;
    const highWidth = (data.high / data.totalVisual) * 100;
    const otherWidth = ((data.totalVisual - data.critical - data.high) / data.totalVisual) * 100;


    return (
        <div className="space-y-3 h-full flex flex-col justify-center">
            <p className="font-bold text-gray-700">{data.total} <span className="font-normal">Total Images</span></p>
            <div className="w-full bg-gray-200 rounded-full h-10 flex overflow-hidden">
                <BarSegment label="Critical" value={data.critical} color="#8B0000" width={criticalWidth} />
                <BarSegment label="High" value={data.high} color="#e74a3b" width={highWidth} />
                <BarSegment label="" value="" color="#f6c23e" width={otherWidth} />
            </div>
        </div>
    );
};

export default ImageSecurityIssues;