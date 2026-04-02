import { google } from "googleapis";

function getAuth() {
  const serviceAccount = process.env.GOOGLE_SERVICE_ACCOUNT;
  if (!serviceAccount) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT environment variable is not set");
  }

  const credentials = JSON.parse(serviceAccount);
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });

  return auth;
}

const FOLDER_MAP: Record<string, string | undefined> = {
  weddings: process.env.GOOGLE_DRIVE_WEDDINGS_FOLDER_ID,
  portraits: process.env.GOOGLE_DRIVE_PORTRAITS_FOLDER_ID,
  fashion: process.env.GOOGLE_DRIVE_FASHION_FOLDER_ID,
};

export async function listPhotosFromDrive(
  category: string,
  pageToken?: string,
  pageSize = 20
) {
  const auth = getAuth();
  const drive = google.drive({ version: "v3", auth });

  const folderId = FOLDER_MAP[category];
  if (!folderId) {
    throw new Error(`No folder ID configured for category: ${category}`);
  }

  const response = await drive.files.list({
    q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
    fields:
      "nextPageToken, files(id, name, mimeType, thumbnailLink, webContentLink, createdTime)",
    pageSize,
    pageToken: pageToken || undefined,
    orderBy: "createdTime desc",
  });

  return {
    files:
      response.data.files?.map((file) => ({
        id: file.id!,
        name: file.name!,
        mimeType: file.mimeType!,
        thumbnailUrl: file.thumbnailLink
          ? file.thumbnailLink.replace("=s220", "=s800")
          : null,
        fullUrl: file.webContentLink || null,
        createdAt: file.createdTime || null,
      })) || [],
    nextPageToken: response.data.nextPageToken || null,
  };
}

export async function getPhotoUrl(fileId: string) {
  const auth = getAuth();
  const drive = google.drive({ version: "v3", auth });

  const response = await drive.files.get({
    fileId,
    fields: "webContentLink, thumbnailLink",
  });

  return {
    thumbnailUrl: response.data.thumbnailLink
      ? response.data.thumbnailLink.replace("=s220", "=s1600")
      : null,
    fullUrl: response.data.webContentLink || null,
  };
}
