"use client";

// face-api.js touches browser globals (Image, canvas, etc.) as soon as its functions run, so
// every export here imports it dynamically inside the function body rather than at module
// top-level — that keeps this file safe to import from a "use client" component even though
// Next.js still renders that component's first pass on the server.

let modelsLoadedPromise: Promise<void> | null = null;

async function ensureModelsLoaded() {
  if (!modelsLoadedPromise) {
    modelsLoadedPromise = (async () => {
      const faceapi = await import("face-api.js");
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
        faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
      ]);
    })();
  }
  return modelsLoadedPromise;
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image"));
    img.src = src;
  });
}

/** Detects every face in an image (by URL) and returns one 128-length descriptor per face. */
export async function computeAllFaceDescriptors(imageUrl: string): Promise<number[][]> {
  await ensureModelsLoaded();
  const faceapi = await import("face-api.js");
  const img = await loadImage(imageUrl);

  const detections = await faceapi
    .detectAllFaces(img, new faceapi.TinyFaceDetectorOptions())
    .withFaceLandmarks()
    .withFaceDescriptors();

  return detections.map((d) => Array.from(d.descriptor));
}

/**
 * Detects the single most prominent face in an uploaded file (a visitor's selfie) and returns
 * its descriptor, or null if no face was found. The image itself never leaves the browser —
 * only this 128-number descriptor is ever sent to the server.
 */
export async function computeSingleFaceDescriptor(file: File): Promise<number[] | null> {
  await ensureModelsLoaded();
  const faceapi = await import("face-api.js");
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await loadImage(objectUrl);
    const detection = await faceapi
      .detectSingleFace(img, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    return detection ? Array.from(detection.descriptor) : null;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
