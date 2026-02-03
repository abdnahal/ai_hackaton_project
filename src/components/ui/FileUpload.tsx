import React, { useRef, useState } from 'react';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    accept?: string;
    label?: string;
}

export function FileUpload({ onFileSelect, accept, label = "Upload File" }: FileUploadProps) {
    const [fileName, setFileName] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            onFileSelect(file);
        }
    };

    return (
        <div
            className="glass-panel"
            style={{
                padding: '2rem',
                borderStyle: 'dashed',
                borderWidth: '2px',
                borderColor: 'hsl(var(--border))',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
            }}
            onClick={() => inputRef.current?.click()}
        >
            <input
                type="file"
                ref={inputRef}
                onChange={handleChange}
                accept={accept}
                style={{ display: 'none' }}
            />
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'hsl(var(--secondary))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                📄
            </div>
            <div>
                <p style={{ fontWeight: 500, textAlign: 'center' }}>
                    {fileName ? fileName : label}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground), 0.6)', textAlign: 'center', marginTop: '0.25rem' }}>
                    SVG, PNG, JPG or GIF (MAX. 800x400px)
                </p>
            </div>
        </div>
    );
}
