import { useState } from "react";
import { uploadAndVerify } from "../services/api";

export default function UploadPanel({ onSuccess }) {
  const [status, setStatus]   = useState(null); // null | "verifying" | "valid" | "invalid" | "error"
  const [digest, setDigest]   = useState("");
  const [fileName, setFileName] = useState("");

  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setStatus("verifying");
    setDigest("");

    try {
      const { data, shaDigest } = await uploadAndVerify(file);
      setDigest(shaDigest);

      if (data.status === "VALID") {
        setStatus("valid");
        onSuccess();              // tell parent to refresh data
      } else {
        setStatus("invalid");
      }
    } catch {
      setStatus("error");
    }
  }

  const statusStyles = {
    verifying: "text-yellow-600 bg-yellow-50",
    valid:     "text-green-700 bg-green-50",
    invalid:   "text-red-700   bg-red-50",
    error:     "text-red-700   bg-red-50",
  };

  const statusMessages = {
    verifying: "⏳ Computing SHA-256 and verifying…",
    valid:     "✅ SHA-256 verified. Data loaded.",
    invalid:   "❌ Hash mismatch — file may be corrupted.",
    error:     "⚠️ Upload failed. Check console.",
  };

  return (
    <div className="upload-panel">
      <h2>Upload Stock Movements JSON</h2>

      <label className="upload-label">
        <input type="file" accept=".json" onChange={handleFileChange} hidden />
        <span className="upload-btn">📂 Choose JSON File</span>
        {fileName && <span className="file-name">{fileName}</span>}
      </label>

      {status && (
        <div className={`status-badge ${statusStyles[status]}`}>
          {statusMessages[status]}
        </div>
      )}

      {digest && (
        <div className="digest-box">
          <strong>SHA-256:</strong>
          <code>{digest}</code>
        </div>
      )}
    </div>
  );
}