import mongoose, { Document, Schema } from "mongoose";

export interface IModel3D extends Document {
  name: string;
  slug: string;
  originalFilename: string;
  storagePath?: string;
  storageUrl: string;
  gridfsId?: mongoose.Types.ObjectId;
  qrUrl?: string;
  fileSize: number;
  ipHash?: string;
  viewCount: number;
  scanCount: number;
  arLaunchCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const Model3DSchema = new Schema<IModel3D>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    originalFilename: {
      type: String,
      required: true,
    },
    storagePath: {
      type: String,
      required: false,
    },
    storageUrl: {
      type: String,
      required: true,
    },
    gridfsId: {
      type: Schema.Types.ObjectId,
      required: false,
    },
    qrUrl: {
      type: String,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    ipHash: {
      type: String,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    scanCount: {
      type: Number,
      default: 0,
    },
    arLaunchCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
Model3DSchema.index({ slug: 1 });
Model3DSchema.index({ createdAt: -1 });

// Force recompilation of model in development mode when schema changes
if (process.env.NODE_ENV === "development" && mongoose.models.Model3D) {
  delete mongoose.models.Model3D;
}

const Model3D =
  mongoose.models.Model3D ||
  mongoose.model<IModel3D>("Model3D", Model3DSchema);

export default Model3D;
