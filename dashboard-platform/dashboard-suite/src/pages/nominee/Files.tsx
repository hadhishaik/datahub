import React, { useEffect, useState } from 'react';
import { fetchNomineeFiles } from '../../services/file.service';
import DataTable from '../../components/ui/DataTable';
import { File } from '../../types';

const Files: React.FC = () => {
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadFiles = async () => {
            try {
                const fetchedFiles = await fetchNomineeFiles();
                setFiles(fetchedFiles);
            } catch (err) {
                setError('Failed to load files');
            } finally {
                setLoading(false);
            }
        };

        loadFiles();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Your Files</h1>
            <DataTable data={files} />
        </div>
    );
};

export default Files;