import { useState } from "react";
import { FiUpload } from "react-icons/fi";

export function UploadZone({ dropText, dropSubtext, onUpload }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (onUpload) onUpload();
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={onUpload}
      className={`upload-dashed h-48 flex flex-col items-center justify-center gap-sm cursor-pointer transition-colors group mb-lg ${
        isDragOver ? "bg-surface-container-high" : "hover:bg-surface-container-high"
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:scale-110 transition-transform">
        <FiUpload className="text-primary text-[32px]" />
      </div>
      <div className="text-center">
        <p className="font-body-md text-body-md text-primary font-medium">{dropText}</p>
        <p className="font-label-sm text-label-sm text-on-surface-variant">{dropSubtext}</p>
      </div>
    </div>
  );
}
