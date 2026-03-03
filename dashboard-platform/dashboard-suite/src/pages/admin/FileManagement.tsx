import React, { useEffect, useState } from 'react';
import { FileUploader } from '../../components/ui/FileUploader';
import { DataTable } from '../../components/ui/DataTable';
import { fileService } from '../../services/file.service';
import { File } from '../../types';

const FileManagement: React.FC = () => {
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const response = await fileService.getFiles();
                setFiles(response.data);
            } catch (err) {
                setError('Failed to fetch files');
            } finally {
                setLoading(false);
            }
        };

        fetchFiles();
    }, []);

    const handleFileUpload = async (file: File) => {
        try {
            await fileService.uploadFile(file);
            setFiles((prevFiles) => [...prevFiles, file]);
        } catch (err) {
            setError('Failed to upload file');
        }
    };

    return (
        <div>
            <h1>File Management</h1>
            {loading && <p>Loading files...</p>}
            {error && <p>{error}</p>}
            <FileUploader onUpload={handleFileUpload} />
            <DataTable data={files} />
        </div>
    );
};

export default FileManagement;