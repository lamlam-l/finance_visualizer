import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const OtherHeader: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="mb-8">
            <div
                className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer w-fit mb-6"
                onClick={() => navigate('/reports')}
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-medium">Back to Reports</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 flex-wrap">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        Other Reports
                    </h1>
                </div>
            </div>
        </div>
    );
};

export default OtherHeader;
