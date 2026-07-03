import { createActor } from "@/backend";

let uploadFileImpl:
  | ((file: import("@/backend").ExternalBlob) => Promise<Uint8Array>)
  | null = null;
let downloadFileImpl:
  | ((file: Uint8Array) => Promise<import("@/backend").ExternalBlob>)
  | null = null;

export function setFileHandlers(
  upload: (file: import("@/backend").ExternalBlob) => Promise<Uint8Array>,
  download: (file: Uint8Array) => Promise<import("@/backend").ExternalBlob>,
) {
  uploadFileImpl = upload;
  downloadFileImpl = download;
}

export function getBackendActor() {
  const canisterId = import.meta.env.CANISTER_ID_BACKEND;
  if (!canisterId) {
    throw new Error("CANISTER_ID_BACKEND is not defined");
  }

  const uploadFn =
    uploadFileImpl ||
    (async () => {
      throw new Error("Upload handler not set");
    });
  const downloadFn =
    downloadFileImpl ||
    (async () => {
      throw new Error("Download handler not set");
    });

  return createActor(canisterId, uploadFn, downloadFn);
}
