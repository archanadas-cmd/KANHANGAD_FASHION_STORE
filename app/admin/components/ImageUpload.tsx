'use client';

import { useState, useRef } from 'react';

interface ImageUploadProps {
    onUpload: (url: string) => void;
    currentImage?: string;
    label?: string;
}

export default function ImageUpload({ onUpload, currentImage, label = 'Upload Image' }: ImageUploadProps) {
    const [mode, setMode] = useState<'file' | 'url'>('file');
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string | null>(currentImage || null);
    const [urlInput, setUrlInput] = useState(currentImage || '');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload file
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/admin/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            const data = await response.json();
            onUpload(data.url);
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to upload image');
            setPreview(currentImage || null);
        } finally {
            setUploading(false);
        }
    };

    const handleUrlSubmit = () => {
        const trimmed = urlInput.trim();
        if (!trimmed) return;
        setPreview(trimmed);
        onUpload(trimmed);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            {/* Mode toggle */}
            <div className="flex gap-2 mb-3">
                <button
                    type="button"
                    onClick={() => setMode('file')}
                    className={`px-3 py-1.5 text-sm rounded-md font-medium transition-colors ${
                        mode === 'file'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    Upload File
                </button>
                <button
                    type="button"
                    onClick={() => setMode('url')}
                    className={`px-3 py-1.5 text-sm rounded-md font-medium transition-colors ${
                        mode === 'url'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    Image URL
                </button>
            </div>

            <div className="flex items-start gap-4">
                {preview && (
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div className="flex-1">
                    {mode === 'file' ? (
                        <>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {uploading ? 'Uploading...' : preview ? 'Change Image' : 'Choose Image'}
                            </button>
                            <p className="text-xs text-gray-500 mt-2">
                                Recommended: JPG, PNG or WebP. Max 5MB.
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="flex gap-2">
                                <input
                                    type="url"
                                    value={urlInput}
                                    onChange={(e) => setUrlInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleUrlSubmit())}
                                    placeholder="https://example.com/image.jpg"
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={handleUrlSubmit}
                                    className="px-3 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 transition-colors"
                                >
                                    Apply
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                Paste a direct image URL and click Apply.
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
