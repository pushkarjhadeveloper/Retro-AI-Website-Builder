import React, { useState, useEffect } from 'react';
import { Folder, Theme, ContentType, Project, Link } from '../types';

interface EditModalProps {
  folder: Folder;
  onSave: (updatedFolder: Folder) => void;
  onDelete: (folderId: string) => void;
  onClose: () => void;
  theme: Theme;
}

const EditModal: React.FC<EditModalProps> = ({ folder, onSave, onDelete, onClose, theme }) => {
  const [name, setName] = useState(folder.name);
  const [content, setContent] = useState(folder.content);
  const { colors } = theme;

  useEffect(() => {
    setName(folder.name);
    setContent(folder.content);
  }, [folder]);

  const handleSave = () => {
    onSave({ ...folder, name, content });
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${folder.name}"? This action cannot be undone.`)) {
      onDelete(folder.id);
      onClose();
    }
  };

  const renderContentFields = () => {
    switch (folder.contentType) {
      case ContentType.TEXT:
        return (
          <textarea
            value={content as string}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-40 p-2"
            style={inputStyle}
          />
        );
      case ContentType.PROJECTS:
        return (
          <div className="space-y-2">
            {(content as Project[]).map((proj, index) => (
              <div key={index} className="space-y-1 p-2" style={{ border: `1px solid ${colors.borderDark}`}}>
                <input
                  type="text" value={proj.title} placeholder="Title"
                  onChange={(e) => {
                    const newContent = [...(content as Project[])];
                    newContent[index].title = e.target.value;
                    setContent(newContent);
                  }}
                  style={inputStyle} className="w-full p-1"
                />
                <textarea
                  value={proj.description} placeholder="Description"
                  onChange={(e) => {
                    const newContent = [...(content as Project[])];
                    newContent[index].description = e.target.value;
                    setContent(newContent);
                  }}
                  style={inputStyle} className="w-full p-1 h-20"
                />
              </div>
            ))}
          </div>
        );
       case ContentType.LINKS:
        return (
          <div className="space-y-2">
            {(content as Link[]).map((link, index) => (
              <div key={index} className="flex space-x-2 p-2" style={{ border: `1px solid ${colors.borderDark}`}}>
                <input
                  type="text" value={link.platform} placeholder="Platform (e.g., GitHub)"
                  onChange={(e) => {
                    const newContent = [...(content as Link[])];
                    newContent[index].platform = e.target.value;
                    setContent(newContent);
                  }}
                  style={inputStyle} className="w-1/2 p-1"
                />
                 <input
                  type="text" value={link.url} placeholder="URL"
                  onChange={(e) => {
                    const newContent = [...(content as Link[])];
                    newContent[index].url = e.target.value;
                    setContent(newContent);
                  }}
                  style={inputStyle} className="w-1/2 p-1"
                />
              </div>
            ))}
          </div>
        );
      default:
        return <p>This folder's content cannot be edited directly.</p>;
    }
  };
  
  const inputStyle = {
    borderTop: `2px solid ${colors.borderDark}`,
    borderLeft: `2px solid ${colors.borderDark}`,
    borderBottom: `2px solid ${colors.borderLight}`,
    borderRight: `2px solid ${colors.borderLight}`,
    backgroundColor: colors.contentBg,
    color: colors.textPrimary,
  };

  const buttonStyle = {
    background: colors.buttonBg,
    borderTop: `2px solid ${colors.borderLight}`,
    borderLeft: `2px solid ${colors.borderLight}`,
    borderRight: `2px solid ${colors.borderDark}`,
    borderBottom: `2px solid ${colors.borderDark}`,
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[3000]">
      <div className="w-[600px] max-w-[95vw]" style={{...buttonStyle, background: colors.windowBg, padding: '2px'}}>
         <div className="flex items-center justify-between p-1" style={{ background: colors.windowHeader, color: colors.textSecondary }}>
            <h2 className="font-bold text-sm pl-1">Edit: {folder.name}</h2>
            <button onClick={onClose} className="w-6 h-6 flex items-center justify-center font-bold" style={buttonStyle}>X</button>
        </div>
        <div className="p-4 space-y-4">
            <div>
                <label className="block mb-1 font-bold">Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2" style={inputStyle} />
            </div>
             <div>
                <label className="block mb-1 font-bold">Content:</label>
                {renderContentFields()}
            </div>
            <div className="flex justify-between mt-4">
                {folder.isDeletable ? (
                     <button onClick={handleDelete} className="px-4 py-2" style={{...buttonStyle, background: '#ff6347', color: 'white'}}>Delete</button>
                ) : <div />}
                <div className="space-x-2">
                    <button onClick={onClose} className="px-4 py-2" style={buttonStyle}>Cancel</button>
                    <button onClick={handleSave} className="px-4 py-2 font-bold" style={buttonStyle}>Save Changes</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
