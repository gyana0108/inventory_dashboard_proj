import axios from "axios";

const BASE = "http://localhost:8080/api";

/**
 * Upload JSON file. Computes SHA-256 in browser and sends both
 * file + digest to the backend.
 */
export async function uploadAndVerify(file) {
  // 1. Read file as ArrayBuffer
  const buffer = await file.arrayBuffer();

  // 2. Compute SHA-256 using Web Crypto API (no libraries needed)
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray  = Array.from(new Uint8Array(hashBuffer));
  const shaDigest  = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

  // 3. Build multipart form
  const form = new FormData();
  form.append("file", file);
  form.append("shaDigest", shaDigest);

  const { data } = await axios.post(`${BASE}/verify-file`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return { data, shaDigest };
}

/**
 * Fetch filtered movements from backend.
 */
export async function fetchMovements({ from, to, type, warehouse }) {
  const params = { from, to };
  if (type && type !== "ALL") params.type = type;
  if (warehouse && warehouse !== "ALL") params.warehouse = warehouse;

  const { data } = await axios.get(`${BASE}/movements`, { params });
  return data;
}