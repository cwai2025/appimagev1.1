import React, { useState, useCallback } from 'react';
import { Icon } from './Icon';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (files: FileList | null) => {
        if (files && files.length > 0) {
            onImageUpload(files[0]);
        }
    };

    // FIX: Corrected event handler signatures to use React.DragEvent<HTMLLabelElement>
    // because they are attached to a <label> element, resolving the TypeScript type mismatch.
    const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileChange(e.dataTransfer.files);
    }, [onImageUpload]);

    return (
        <div className="max-w-2xl mx-auto">
            <label
                htmlFor="file-upload"
                className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ${
                    isDragging ? 'border-cyan-400 bg-gray-800' : 'border-gray-600 bg-gray-800/50 hover:border-gray-500 hover:bg-gray-800'
                }`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                    <Icon name="upload" className={`w-12 h-12 mb-4 text-gray-400 transition-colors duration-300 ${isDragging ? 'text-cyan-400' : ''}`} />
                    <p className="mb-2 text-lg font-semibold text-gray-300">
                        <span className="text-cyan-400">Haz clic para subir</span> o arrastra y suelta
                    </p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF, WEBP</p>
                </div>
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e.target.files)}
                />
            </label>
        </div>
    );
};