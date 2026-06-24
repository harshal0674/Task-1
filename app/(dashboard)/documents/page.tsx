'use client';

import React, { useState } from 'react';
import { mockCompanyDocuments, mockUserDocuments, UserDocument, CompanyDocument } from '../../../lib/mock-data/documents';
import { Upload, FileText, Download, ShieldCheck, Clock, AlertCircle, RefreshCw } from 'lucide-react';

export default function DocumentsPage() {
  const [personalDocs, setPersonalDocs] = useState<UserDocument[]>(mockUserDocuments);
  const [companyDocs] = useState<CompanyDocument[]>(mockCompanyDocuments);

  // Form states
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<UserDocument['type']>('ID Proof');
  const [fileName, setFileName] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !fileName) return;

    setIsUploading(true);
    triggerToast(`Uploading document: ${fileName}...`);

    setTimeout(() => {
      setIsUploading(false);
      triggerToast(`Document uploaded successfully! Pending HR verification.`);

      const newDoc: UserDocument = {
        id: `ud-${Date.now()}`,
        employeeId: 'emp-1',
        name: fileName,
        type: docType,
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'Pending',
        fileSize: '1.8 MB'
      };

      setPersonalDocs(prev => [newDoc, ...prev]);
      
      // Reset Form
      setDocName('');
      setFileName('');
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleDownload = (name: string) => {
    triggerToast(`Downloading: ${name}...`);
  };

  return (
    <div className="space-y-4 animate-fade-in relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[340px] bg-foreground text-background text-xs py-2 px-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-border animate-slide-in">
          <ShieldCheck className="w-4 h-4 text-primary animate-pulse" />
          <span className="flex-1 font-semibold">{toastMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Document Vault</h2>
        <span className="text-[10px] text-muted-foreground font-semibold">Secure Storage</span>
      </div>

      {/* Upload Panel */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5 flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5 text-primary" />
          Upload Personal Documents
        </h3>

        <form onSubmit={handleUpload} className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Document Name</label>
            <input
              type="text"
              required
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              placeholder="e.g. Driver's License, W-4 Form"
              className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Doc Category</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as UserDocument['type'])}
                className="w-full p-2 border border-border rounded-xl bg-muted/40 font-medium focus:outline-none"
              >
                <option value="ID Proof">ID Proof</option>
                <option value="Tax Form">Tax Form</option>
                <option value="Education Certificate">Education Certificate</option>
                <option value="Previous Employment">Previous Employment</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground">Select File</label>
              <div className="relative">
                <input
                  type="file"
                  required
                  id="doc-file"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="doc-file"
                  className="w-full p-2 border border-dashed border-border rounded-xl bg-muted/20 hover:bg-muted/40 font-medium flex items-center justify-center gap-1.5 cursor-pointer text-[10px] text-muted-foreground truncate"
                >
                  <Upload className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="truncate">{fileName || 'Choose File...'}</span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isUploading}
            className="w-full py-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            {isUploading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Uploading...
              </>
            ) : (
              'Upload Document'
            )}
          </button>
        </form>
      </div>

      {/* Company Handbook Downloads */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">Company Resources</h3>
        
        <div className="divide-y divide-border">
          {companyDocs.map((doc) => (
            <div key={doc.id} className="py-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground truncate max-w-[190px]">{doc.name}</div>
                  <div className="text-[8px] text-muted-foreground">Published: {doc.publishDate}</div>
                </div>
              </div>
              <button
                onClick={() => handleDownload(doc.name)}
                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all"
                aria-label="Download Document"
              >
                <Download className="w-4.5 h-4.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Personal Uploaded Documents List */}
      <div className="bg-background border border-border rounded-2xl p-4 shadow-soft space-y-3">
        <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">My Documents</h3>

        <div className="divide-y divide-border">
          {personalDocs.map((doc) => (
            <div key={doc.id} className="py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-foreground truncate max-w-[190px]">{doc.name}</div>
                  <div className="text-[8px] text-muted-foreground">
                    {doc.type} • {doc.fileSize} • {doc.uploadDate}
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                doc.status === 'Verified' 
                  ? 'bg-success/15 text-success border border-success/20' 
                  : doc.status === 'Pending'
                    ? 'bg-warning/15 text-warning border border-warning/20'
                    : 'bg-destructive/15 text-destructive border border-destructive/20'
              }`}>
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
