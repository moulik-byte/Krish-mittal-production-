/** One photo's worth of detected face descriptors, keyed by its Cloudinary public ID. */
export interface FaceIndexEntry {
  photoId: string;
  photoUrl: string;
  category: string;
  /** One 128-length descriptor per face detected in the photo. */
  descriptors: number[][];
}

export interface FaceSearchResult {
  photoId: string;
  photoUrl: string;
  category: string;
  /** Euclidean distance to the closest matching face — lower is a better match. */
  distance: number;
}
