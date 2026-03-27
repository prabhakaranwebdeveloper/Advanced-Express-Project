import multer from "multer";
import path from "path";
import fs from "fs";

// helper to create folder if not exists
const createFolder = (folderPath: string) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    let folder = "uploads/images/";

    if (file.mimetype.startsWith("video")) {
      folder = "uploads/videos/";
    }

    // ✅ create folder automatically
    createFolder(folder);

    cb(null, folder);
  },

  filename: (_req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });