
import React, { useState, useRef, useCallback } from 'react';
import { Icon } from './Icon';

interface ImageViewerCardProps {
    imageUrl: string;
    title: string;
    isOriginal?: boolean;
}

export const ImageViewerCard: React.FC<ImageViewerCardProps> = ({ imageUrl, title, isOriginal = false }) => {
    const [zoom, setZoom] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleZoomIn = useCallback(() => setZoom(prev => Math.min(prev + 0.2, 3)), []);
    const handleZoomOut = useCallback(() => setZoom(prev => Math.max(prev - 0.2, 0.5)), []);
    
    const handleFullscreen = useCallback(() => {
        if (containerRef.current) {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                containerRef.current.requestFullscreen().catch(err => {
                    alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
                });
            }
        }
    }, []);

    const handleDownload = useCallback(() => {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `${title.replace(/\s+/g, '_')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [imageUrl, title]);
    
    return (
        <div ref={containerRef} className="relative group bg-gray-800 rounded-lg overflow-hidden shadow-lg aspect-square flex flex-col justify-between p-2 fullscreen:p-8">
            <div className="overflow-hidden flex-grow flex items-center justify-center rounded-md">
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="w-full h-full object-contain transition-transform duration-300"
                    style={{ transform: `scale(${zoom})` }}
                />
            </div>
             <p className="absolute top-2 left-3 text-sm font-bold bg-black/50 text-white px-2 py-1 rounded">
                {title}
            </p>
            <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={handleZoomIn} className="bg-black/50 p-2 rounded-full text-white hover:bg-cyan-500 transition-colors"><Icon name="zoom-in" /></button>
                <button onClick={handleZoomOut} className="bg-black/50 p-2 rounded-full text-white hover:bg-cyan-500 transition-colors"><Icon name="zoom-out" /></button>
                <button onClick={handleFullscreen} className="bg-black/50 p-2 rounded-full text-white hover:bg-cyan-500 transition-colors"><Icon name="fullscreen" /></button>
                {!isOriginal && (
                    <button onClick={handleDownload} className="bg-black/50 p-2 rounded-full text-white hover:bg-cyan-500 transition-colors"><Icon name="download" /></button>
                )}
            </div>
        </div>
    );
};
