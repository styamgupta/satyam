'use client';
import { useEffect, useState, useRef } from "react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Head from "next/head";
import { useSelector, useDispatch } from "react-redux";
import { fetchUser } from '../../redux/user/userdata';

export default function FileUploaderWithMessage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [lastUploadTime, setLastUploadTime] = useState(0);
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  useEffect(() => {
    if (user.status === "idle") {
      dispatch(fetchUser());
    }
  }, [dispatch, user.status]);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;
    
    // File size validation
    const maxSize = 5 * 1024 * 1024;
    if (selectedFile.size > maxSize) {
      toast.error("File size exceeds 5MB limit");
      return;
    }
    
    // Optional file type validation
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error("Only JPG, PNG, or PDF files are allowed");
      return;
    }
    
    setFile(selectedFile);
  };

  const handleMessageChange = (event) => {
    setMessage(event.target.value);
  };

  const handleUpload = async () => {
    if (!user.email) {
      toast.error("Please log in to upload files");
      return;
    }

    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }

    // Rate limiting
    if (Date.now() - lastUploadTime < 5000) {
      toast.warn("Please wait a moment before uploading again");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setLastUploadTime(Date.now());
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('email', user.email);
      formData.append('msg', message);

      const xhr = new XMLHttpRequest();
      
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setUploadProgress(Math.round((event.loaded / event.total) * 100));
        }
      };

      const response = await new Promise((resolve, reject) => {
        xhr.open('POST', '/api/upload');
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.response));
          } else {
            reject(new Error(xhr.statusText));
          }
        };
        xhr.onerror = () => reject(new Error('Network error'));
        xhr.send(formData);
      });

      toast.success(
        <div>
          <div className="font-bold">Upload Successful!</div>
          <div>File: {file.name}</div>
          {message && <div>Message: {message}</div>}
        </div>
      );
      
      resetForm();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.message || "An error occurred during upload");
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const resetForm = () => {
    setFile(null);
    setMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <Head>
        <title>File Uploader with Message | Upload and Send Text</title>
        <meta name="description" content="Upload any file type with an accompanying message" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="File Uploader with Message" />
        <meta property="og:description" content="Upload files with messages" />
        <meta property="og:url" content="https://yourdomain.com/upload" />
      </Head>
      
      <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
        <div className="w-full max-w-md bg-gray-900 text-white rounded-lg shadow-xl overflow-hidden mx-4">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-center mb-6">File Upload with Message</h1>
            
            {/* File Upload Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" htmlFor="fileInput">
                Select File (Max 5MB)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  id="fileInput"
                  className="block w-full text-sm text-gray-400
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-500 file:text-white
                    hover:file:bg-blue-600
                    cursor-pointer"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  accept=".jpg,.jpeg,.png,.pdf" // Optional: restrict file types
                />
              </div>
              {file && (
                <p className="mt-2 text-sm text-gray-400">
                  Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                </p>
              )}
            </div>

            {/* Message Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" htmlFor="messageInput">
                Message (Optional)
              </label>
              <textarea
                id="messageInput"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                value={message}
                onChange={handleMessageChange}
                placeholder="Add a message to accompany your file..."
                maxLength={1000}
              />
              <p className="text-xs text-gray-500 mt-1">
                {message.length}/1000 characters
              </p>
            </div>

            {/* Progress Bar */}
            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="mb-4">
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">
                  {uploadProgress}% uploaded
                </p>
              </div>
            )}

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className={`w-full py-3 px-4 rounded-md font-medium
                ${!file || isUploading ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
                transition-colors duration-200 flex items-center justify-center gap-2`}
            >
              {isUploading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Uploading...
                </>
              ) : (
                'Upload File with Message'
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}