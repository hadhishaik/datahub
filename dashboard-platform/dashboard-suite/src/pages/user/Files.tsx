import React, { useEffect, useState } from 'react';
import { FileUploader } from '../../components/ui/FileUploader';
import { DataTable } from '../../components/ui/DataTable';
import { fileService } from '../../services/file.service';

const Files = () => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const response = await fileService.getUserFiles();
                setFiles(response.data);
            } catch (err) {
                setError('Failed to load files');
            } finally {
                setLoading(false);
            }
        };

        fetchFiles();
    }, []);

    const handleFileUpload = async (file) => {
        try {
            await fileService.uploadFile(file);
            setFiles((prevFiles) => [...prevFiles, file]);
        } catch (err) {
            setError('Failed to upload file');
        }
    };

    return (
        <div className="files-container">
            <h1>Your Files</h1>
            {loading && <p>Loading files...</p>}
            {error && <p className="error">{error}</p>}
            <FileUploader onUpload={handleFileUpload} />
            <DataTable data={files} />
        </div>
    );
};

export default Files;