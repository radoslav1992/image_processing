'use client';

import { useState, useCallback, useEffect } from 'react';
import { useDropzone, FileWithPath } from 'react-dropzone';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/lib/api';
import Link from 'next/link';

interface FileWithPreview extends File {
  preview: string;
}

interface Image {
  id: string;
  original_filename: string;
  processed_filename: string | null;
  status: 'processing' | 'completed' | 'failed';
}

export default function DashboardPage() {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [images, setImages] = useState<Image[]>([]);
  const { user, logout } = useAuth();

  const fetchImages = async () => {
    try {
      const response = await api.get('/images/');
      setImages(response.data);
    } catch (error) {
      console.error('Failed to fetch images', error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchImages();
    }
  }, [user]);

  const onDrop = useCallback((acceptedFiles: FileWithPath[]) => {
    setFiles(acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    })));
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/*': []
    }
  });

  const handleUpload = async () => {
    if (files.length === 0) return;
    const formData = new FormData();
    formData.append('file', files[0]);

    try {
      await api.post('/images/upload', formData);
      setFiles([]);
      fetchImages(); // Refresh image list
    } catch (error) {
      console.error('Upload failed', error);
    }
  };
  
  const thumbs = files.map(file => (
    <div key={file.name} className="inline-flex border-2 border-gray-200 rounded-lg p-1 mb-2 mr-2">
      <div className="flex min-w-0 overflow-hidden">
        <img
          src={file.preview}
          className="block w-auto h-20"
          onLoad={() => { URL.revokeObjectURL(file.preview) }}
        />
      </div>
    </div>
  ));

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">Dashboard</h1>
        <nav>
          <ul>
            <li className="mb-4"><Link href="/dashboard" className="hover:text-gray-300">My Images</Link></li>
            <li className="mb-4"><Link href="/subscription" className="hover:text-gray-300">Subscription</Link></li>
            <li className="mb-4"><button onClick={logout} className="hover:text-gray-300">Logout</button></li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-100">
        <section className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Upload Image</h2>
          <div {...getRootProps({ className: 'dropzone' })} className="border-4 border-dashed border-gray-400 rounded-lg p-16 text-center cursor-pointer">
            <input {...getInputProps()} />
            <p>Drag 'n' drop some files here, or click to select files</p>
          </div>
          <aside className="mt-4">
            {thumbs}
          </aside>
          <button onClick={handleUpload} className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded" disabled={files.length === 0}>
            Upload
          </button>
        </section>
        
        <section>
          <h2 className="text-3xl font-bold mb-4">My Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {images.map(image => (
              <div key={image.id} className="bg-white rounded-lg shadow-md p-4">
                <img src={`http://localhost:8000/processed/${image.processed_filename}`} alt={image.original_filename} className="w-full h-48 object-cover rounded-t-lg" />
                <div className="p-4">
                  <p className="font-bold">{image.original_filename}</p>
                  <p>Status: {image.status}</p>
                  {image.status === 'completed' && (
                    <a href={`http://localhost:8000/processed/${image.processed_filename}`} download className="text-blue-500 hover:underline">Download</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
