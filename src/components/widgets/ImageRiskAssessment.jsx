const BarSegment = ({ label, value, color, width }) => (
    <div style={{ width: `${width}%`, backgroundColor: color }} className="h-full flex items-center justify-center text-white text-xs font-bold transition-all duration-300">
        <div className="flex flex-col text-center">
            <span>{label}</span>
            <span>({value})</span>
        </div>
    </div>
);

const ImageRiskAssessment = () => {
    const data = {
        total: 1470,
        critical: 9,
        high: 950,
        // The rest is calculated to fill the bar, representing medium/low
        other: 1470 - 9 - 950
    };

    const criticalWidth = (data.critical / data.total) * 100;
    const highWidth = (data.high / data.total) * 100;
    const otherWidth = (data.other / data.total) * 100;

    return (
        <div className="space-y-3 h-full flex flex-col justify-center">
            <p className="font-bold text-gray-700">{data.total} <span className="font-normal">Total Vulnerabilities</span></p>
            <div className="w-full bg-gray-200 rounded-full h-10 flex overflow-hidden">
                <BarSegment label="Critical" value={data.critical} color="#e74a3b" width={criticalWidth} />
                <BarSegment label="High" value={data.high} color="#f6c23e" width={highWidth} />
                <BarSegment label="" value="" color="#36b9cc" width={otherWidth} />
            </div>
        </div>
    );
};

export default ImageRiskAssessment;