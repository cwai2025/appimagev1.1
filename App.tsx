
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Loader } from './components/Loader';
import { ImageViewerCard } from './components/ImageViewerCard';
import { GeneratedImage } from './types';
import { generateAllAngles } from './services/geminiService';
import { Icon } from './components/Icon';

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<File | null>(null);
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
    const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [progressMessage, setProgressMessage] = useState('');

    const handleImageUpload = useCallback(async (file: File) => {
        if (!file.type.startsWith('image/')) {
            setError('Por favor, sube un archivo de imagen válido.');
            return;
        }

        URL.revokeObjectURL(originalImageUrl || '');
        
        setOriginalImage(file);
        setOriginalImageUrl(URL.createObjectURL(file));
        setIsLoading(true);
        setGeneratedImages([]);
        setError(null);
        setProgressMessage('Preparando imagen...');
        
        try {
            const results = await generateAllAngles(file, (angle) => {
                setProgressMessage(`Generando ${angle}...`);
            });
            setGeneratedImages(results);
        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'Ocurrió un error desconocido.';
            setError(`Error al generar imágenes: ${errorMessage}. Por favor, inténtalo de nuevo.`);
        } finally {
            setIsLoading(false);
            setProgressMessage('');
        }
    }, [originalImageUrl]);
    
    const handleReset = useCallback(() => {
        URL.revokeObjectURL(originalImageUrl || '');
        setOriginalImage(null);
        setOriginalImageUrl(null);
        setGeneratedImages([]);
        setError(null);
        setIsLoading(false);
        setProgressMessage('');
    }, [originalImageUrl]);

    return (
        <div className="bg-gray-900 text-gray-200 min-h-screen font-sans">
            <div className="container mx-auto px-4 py-8">
                <header className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                        Generador de <span className="text-cyan-400">Planos de Cámara</span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        Sube una imagen y obtén al instante 6 ángulos de cámara diferentes generados por IA.
                    </p>
                </header>

                <main>
                    {isLoading && <Loader message={progressMessage} />}
                    
                    {!isLoading && !originalImage && (
                        <ImageUploader onImageUpload={handleImageUpload} />
                    )}
                    
                    {error && (
                        <div className="text-center my-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg max-w-lg mx-auto">
                            <p className="font-bold">Error</p>
                            <p>{error}</p>
                        </div>
                    )}
                    
                    {!isLoading && originalImage && (
                        <div>
                             <div className="flex justify-center mb-8">
                                <button
                                    onClick={handleReset}
                                    className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
                                >
                                    <Icon name="upload" />
                                    Empezar de Nuevo
                                </button>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-1">
                                    <h2 className="text-2xl font-bold mb-4 text-cyan-400 text-center lg:text-left">Imagen Original</h2>
                                    {originalImageUrl && <ImageViewerCard imageUrl={originalImageUrl} title="Original" isOriginal={true} />}
                                </div>
                                <div className="lg:col-span-2">
                                    <h2 className="text-2xl font-bold mb-4 text-cyan-400 text-center lg:text-left">Planos Generados</h2>
                                    {generatedImages.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                            {generatedImages.map((img) => (
                                                <ImageViewerCard key={img.angle} imageUrl={img.imageUrl} title={img.angle} />
                                            ))}
                                        </div>
                                    ) : (
                                       !error && <p className="text-gray-500 text-center">No se han generado imágenes.</p> 
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
