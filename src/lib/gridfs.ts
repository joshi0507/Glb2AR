import mongoose from "mongoose";
import { GridFSBucket, ObjectId } from "mongodb";
import { Readable } from "stream";

/**
 * Uploads a file buffer to MongoDB GridFS.
 * @param buffer File buffer to upload
 * @param filename Original name of the file
 * @param contentType MIME type of the file
 * @returns The ObjectId of the saved file in GridFS
 */
export async function uploadToGridFS(
  buffer: Buffer,
  filename: string,
  contentType: string = "model/gltf-binary"
): Promise<ObjectId> {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database connection is not established. Call connectDB first.");
  }

  const bucket = new GridFSBucket(db, {
    bucketName: "glb_files",
  });

  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, {
      metadata: { contentType, uploadedAt: new Date() },
    });

    const readable = new Readable();
    readable.push(buffer);
    readable.push(null);

    readable.pipe(uploadStream)
      .on("finish", () => {
        resolve(uploadStream.id as ObjectId);
      })
      .on("error", (err) => {
        reject(err);
      });
  });
}

/**
 * Retrieves a download stream from MongoDB GridFS by ID.
 * @param id GridFS file ID (string or ObjectId)
 * @returns Node.js Readable stream of the file content
 */
export async function getGridFSStream(id: string | ObjectId): Promise<import("mongodb").GridFSBucketReadStream> {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database connection is not established. Call connectDB first.");
  }

  const bucket = new GridFSBucket(db, {
    bucketName: "glb_files",
  });

  const objectId = typeof id === "string" ? new ObjectId(id) : id;

  // Verify file exists first
  const files = await bucket.find({ _id: objectId }).toArray();
  if (files.length === 0) {
    throw new Error("File not found in GridFS");
  }

  return bucket.openDownloadStream(objectId);
}

/**
 * Deletes a file from MongoDB GridFS.
 * @param id GridFS file ID (string or ObjectId)
 */
export async function deleteFromGridFS(id: string | ObjectId): Promise<void> {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database connection is not established. Call connectDB first.");
  }

  const bucket = new GridFSBucket(db, {
    bucketName: "glb_files",
  });

  const objectId = typeof id === "string" ? new ObjectId(id) : id;
  await bucket.delete(objectId);
}
