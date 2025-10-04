import React, { useState } from "react";
import { UploadCloud, Trash2 } from "lucide-react";

export const Upload = ({ onUpload, uploadedFiles }) => {
  const [fileList, setFileList] = useState(uploadedFiles || []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFileList([...fileList, ...files]);
    if (onUpload) onUpload(files);
  };

  const handleRemoveFile = (index) => {
    const newFileList = fileList.filter((_, i) => i !== index);
    setFileList(newFileList);
  };

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 p-2 border rounded-md cursor-pointer hover:bg-gray-100">
        <UploadCloud size={18} />
        <span>Upload File</span>
        <input
          type="file"
          className="hidden"
          multiple
          onChange={handleFileChange}
        />
      </label>
      {fileList.length > 0 && (
        <ul className="space-y-2">
          {fileList.map((file, index) => (
            <li
              key={index}
              className="flex items-center justify-between p-2 border rounded-md"
            >
              <span>{file.name}</span>
              <button
                onClick={() => handleRemoveFile(index)}
                className="p-1 text-red-500 hover:bg-red-100 rounded-full"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const Button = ({ children, icon: Icon, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:ring-2 focus:ring-blue-300"
  >
    {Icon && <Icon size={18} />}
    <span>{children}</span>
  </button>
);

export default function App() {
  const handleUpload = (files) => {
    console.log("Uploaded files:", files);
  };

  const handleButtonClick = () => {
    console.log("Button clicked!");
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-lg font-bold">Custom Upload and Button</h1>
      <Upload onUpload={handleUpload} />
      <Button icon={UploadCloud} onClick={handleButtonClick}>
        Submit
      </Button>
    </div>
  );
}
