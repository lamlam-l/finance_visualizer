import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	ReferenceLine
} from 'recharts';
import { RotateCcw, Maximize2 } from 'lucide-react';
import { Transaction } from '../../types';
import { calculateNetWorthHistory } from '../../services/analytics';
import { formatCurrency } from '../../utils/currency';
import Modal from '../Modal';

interface NetWorthChartProps {
	transactions: Transaction[];
}

// Inner component to handle chart logic and rendering
const InteractiveNetWorthChart = ({
	data,
	height = 300,
	onExpand,
	title,
	subtitle,
	isInDialog = false
}: {
	data: any[],
	height?: number | string,
	onExpand?: () => void,
	title?: React.ReactNode,
	subtitle?: React.ReactNode,
	isInDialog?: boolean
}) => {
	const chartContainerRef = useRef<HTMLDivElement>(null);
	const [domain, setDomain] = useState<[number, number] | null>(null);
	const [yDomain, setYDomain] = useState<[number, number] | null>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [startY, setStartY] = useState(0);
	const [startDomain, setStartDomain] = useState<[number, number] | null>(null);
	const [startYDomain, setStartYDomain] = useState<[number, number] | null>(null);

	const dataMin = useMemo(() => data.length > 0 ? data[0].date : 0, [data]);
	const dataMax = useMemo(() => data.length > 0 ? data[data.length - 1].date : 0, [data]);

	const yDataMin = useMemo(() => {
		if (data.length === 0) return 0;
		return Math.min(...data.map(d => d.value));
	}, [data]);

	const yDataMax = useMemo(() => {
		if (data.length === 0) return 0;
		return Math.max(...data.map(d => d.value));
	}, [data]);

	useEffect(() => {
		if (data.length > 0) {
			setDomain([dataMin, dataMax]);
			setYDomain([yDataMin, yDataMax]);
		}
	}, [dataMin, dataMax, yDataMin, yDataMax, data.length]);

	const yearMarkers = useMemo(() => {
		if (!dataMin || !dataMax) return [];
		const markers = [];
		const startYear = new Date(dataMin).getFullYear();
		const endYear = new Date(dataMax).getFullYear();
		let currentYear = new Date(dataMin).getMonth() === 0 && new Date(dataMin).getDate() === 1
			? startYear
			: startYear + 1;
		while (currentYear <= endYear) {
			const date = new Date(currentYear, 0, 1).getTime();
			if (date <= dataMax) {
				markers.push({ date, year: currentYear });
			}
			currentYear++;
		}
		return markers;
	}, [dataMin, dataMax]);

	const resetZoom = () => {
		setDomain([dataMin, dataMax]);
		setYDomain([yDataMin, yDataMax]);
	};

	useEffect(() => {
		const container = chartContainerRef.current;
		if (!container) return;
		const handleWheel = (e: WheelEvent) => {
			e.preventDefault();

			// Shift key: zoom Y-axis (vertical)
			if (e.shiftKey) {
				if (!yDomain) return;
				const [currentMin, currentMax] = yDomain;
				const range = currentMax - currentMin;
				const ZOOM_SPEED = 0.1;
				const direction = e.deltaY > 0 ? 1 : -1;
				let newRange = range * (1 + direction * ZOOM_SPEED);

				// Minimum range: 5% of total data range
				const minRange = (yDataMax - yDataMin) * 0.05;
				const maxRange = yDataMax - yDataMin;
				if (newRange < minRange) newRange = minRange;
				if (newRange > maxRange) newRange = maxRange;

				const center = (currentMin + currentMax) / 2;
				let newMin = center - newRange / 2;
				let newMax = center + newRange / 2;

				if (newMin < yDataMin) { newMin = yDataMin; newMax = newMin + newRange; }
				if (newMax > yDataMax) { newMax = yDataMax; newMin = newMax - newRange; }

				setYDomain([newMin, newMax]);
			} else {
				// Default: zoom X-axis (horizontal)
				if (!domain) return;
				const [currentMin, currentMax] = domain;
				const range = currentMax - currentMin;
				const ZOOM_SPEED = 0.1;
				const direction = e.deltaY > 0 ? 1 : -1;
				let newRange = range * (1 + direction * ZOOM_SPEED);
				const minRange = 1000 * 60 * 60 * 24 * 7;
				const maxRange = dataMax - dataMin;
				if (newRange < minRange) newRange = minRange;
				if (newRange > maxRange) newRange = maxRange;
				const center = (currentMin + currentMax) / 2;
				let newMin = center - newRange / 2;
				let newMax = center + newRange / 2;
				if (newMin < dataMin) { newMin = dataMin; newMax = newMin + newRange; }
				if (newMax > dataMax) { newMax = dataMax; newMin = newMax - newRange; }
				setDomain([newMin, newMax]);
			}
		};
		container.addEventListener('wheel', handleWheel, { passive: false });
		return () => container.removeEventListener('wheel', handleWheel);
	}, [domain, yDomain, dataMin, dataMax, yDataMin, yDataMax]);

	const handleMouseDown = (e: React.MouseEvent) => {
		if (!domain || !yDomain) return;
		setIsDragging(true);
		setStartX(e.clientX);
		setStartY(e.clientY);
		setStartDomain(domain);
		setStartYDomain(yDomain);
		document.body.style.cursor = 'grabbing';
	};

	const handleMouseMove = useCallback((e: MouseEvent) => {
		if (!isDragging || !startDomain || !startYDomain || !chartContainerRef.current) return;

		// Handle horizontal panning
		const dx = e.clientX - startX;
		const width = chartContainerRef.current.clientWidth;
		if (width > 0) {
			const [startMin, startMax] = startDomain;
			const currentRange = startMax - startMin;
			const shift = (dx / width) * currentRange;
			let newMin = startMin - shift;
			let newMax = startMax - shift;
			if (newMin < dataMin) { newMin = dataMin; newMax = newMin + currentRange; }
			if (newMax > dataMax) { newMax = dataMax; newMin = newMax - currentRange; }
			setDomain([newMin, newMax]);
		}

		// Handle vertical panning
		const dy = e.clientY - startY;
		const height = chartContainerRef.current.clientHeight;
		if (height > 0) {
			const [startYMin, startYMax] = startYDomain;
			const currentYRange = startYMax - startYMin;
			const yShift = (dy / height) * currentYRange;
			let newYMin = startYMin + yShift;
			let newYMax = startYMax + yShift;
			if (newYMin < yDataMin) { newYMin = yDataMin; newYMax = newYMin + currentYRange; }
			if (newYMax > yDataMax) { newYMax = yDataMax; newYMin = newYMax - currentYRange; }
			setYDomain([newYMin, newYMax]);
		}
	}, [isDragging, startX, startY, startDomain, startYDomain, dataMin, dataMax, yDataMin, yDataMax]);

	const handleMouseUp = useCallback(() => {
		setIsDragging(false);
		setStartDomain(null);
		setStartYDomain(null);
		document.body.style.cursor = 'default';
	}, []);

	useEffect(() => {
		if (isDragging) {
			window.addEventListener('mousemove', handleMouseMove);
			window.addEventListener('mouseup', handleMouseUp);
		} else {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseup', handleMouseUp);
		}
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseup', handleMouseUp);
		};
	}, [isDragging, handleMouseMove, handleMouseUp]);

	const CustomTooltip = ({ active, payload, label }: any) => {
		if (isDragging) return null;
		if (active && payload && payload.length) {
			return (
				<div className="bg-white p-4 border border-slate-200 shadow-xl rounded-xl text-sm z-50">
					<p className="text-slate-500 mb-1 text-xs font-medium uppercase tracking-wide">
						{new Date(label).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
					</p>
					<p className="text-lg font-bold text-brand-700">
						{formatCurrency(payload[0].value)}
					</p>
					<p className="text-xs text-slate-400 mt-1">Total Net Worth</p>
				</div>
			);
		}
		return null;
	};

	const isZoomed = (domain && (domain[0] !== dataMin || domain[1] !== dataMax)) ||
		(yDomain && (yDomain[0] !== yDataMin || yDomain[1] !== yDataMax));

	return (
		<>
			<div className="flex items-center justify-between mb-6 pointer-events-none">
				<div>
					{title}
					{subtitle}
				</div>
			</div>

			<div className="absolute -top-6 right-6 flex items-center gap-2 z-10">
				{isZoomed && (
					<button
						onClick={resetZoom}
						className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-white text-xs font-medium rounded-lg shadow-sm hover:bg-slate-700 transition-colors animate-in fade-in"
					>
						<RotateCcw className="w-3 h-3" />
						Reset Zoom
					</button>
				)}

				{/* Expand Button */}
				{onExpand && (
					<button
						onClick={onExpand}
						className="p-1.5 bg-slate-100 text-slate-600 rounded-lg transition-all hover:text-brand-600 hover:bg-brand-50 cursor-pointer border border-slate-200"
						title="Expand Chart"
					>
						<Maximize2 className="w-4 h-4" />
					</button>
				)}
			</div>

			<div
				ref={chartContainerRef}
				onMouseDown={handleMouseDown}
				className={`w-full select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
				style={{ height }}
			>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart
						data={data}
						margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
					>
						<defs>
							<linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
								<stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
							</linearGradient>
						</defs>
						<CartesianGrid
							strokeDasharray="3 3"
							vertical={false}
							stroke="#e2e8f0"
							strokeWidth={0.5}
						/>
						<XAxis
							dataKey="date"
							type="number"
							domain={domain || ['dataMin', 'dataMax']}
							allowDataOverflow={true}
							tickFormatter={(unixTime) => new Date(unixTime).toLocaleDateString(undefined, { month: 'short', year: '2-digit' })}
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#64748b', fontSize: 12 }}
							dy={10}
							minTickGap={50}
							strokeWidth={0.5}
						/>
						<YAxis
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#64748b', fontSize: 11 }}
							tickFormatter={(value) => {
								if (Math.abs(value) >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
								if (Math.abs(value) >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
								if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(0)}k`;
								return value;
							}}
							width={45}
							domain={yDomain || ['auto', 'auto']}
							allowDataOverflow={true}
							tickCount={isInDialog ? 12 : 6}
						/>
						{yearMarkers.map((marker) => (
							<ReferenceLine
								key={marker.year}
								x={marker.date}
								stroke="#cbd5e1"
								strokeDasharray="4 2"
								label={{
									value: marker.year.toString(),
									position: 'insideTopLeft',
									fill: '#94a3b8',
									fontSize: 12,
									fontWeight: 600
								}}
							/>
						))}
						<Tooltip content={<CustomTooltip />} isAnimationActive={false} />
						<Area
							type="monotone"
							dataKey="value"
							stroke="#4f46e5"
							strokeWidth={2}
							fillOpacity={1}
							fill="url(#colorValue)"
							isAnimationActive={false}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</>
	)
}

export const NetWorthChart: React.FC<NetWorthChartProps> = ({ transactions }) => {
	const data = useMemo(() => calculateNetWorthHistory(transactions), [transactions]);
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<>
			<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-brand-200 transition-colors relative">
				<InteractiveNetWorthChart
					data={data}
					title={<h3 className="font-bold text-slate-800">Net Worth Evolution</h3>}
					// Removed subtitle
					onExpand={() => setIsModalOpen(true)}
					height={300}
				/>
			</div>

			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				title="Net Worth Analysis"
				maxWidth="max-w-[95vw]"
			>
				<div className="relative w-full">
					<InteractiveNetWorthChart
						data={data}
						height="65vh"
						isInDialog={true}
					/>
				</div>
			</Modal>
		</>
	);
};