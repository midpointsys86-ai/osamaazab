/**
 * Cloudinary Integration Service for Osama Azab Football Portfolio & Agency
 * 
 * Account Credentials:
 * - Cloud name: bvbb6x9o
 * - Upload preset: osama_img (unsigned upload)
 * - Asset folder: os_img
 */

export const CLOUDINARY_CONFIG = {
  cloudName: 'bvbb6x9o',
  uploadPreset: 'osama_img',
  assetFolder: 'os_img',
  uploadEndpoint: 'https://api.cloudinary.com/v1_1/bvbb6x9o/image/upload',
  baseUrl: 'https://res.cloudinary.com/bvbb6x9o/image/upload',
} as const;

/**
 * Pre-migrated assets hosted on Cloudinary
 */
export const CLOUDINARY_IMAGES = {
  // Cinematic Loading Screen
  loadingScreen: 'https://res.cloudinary.com/bvbb6x9o/image/upload/v1788047460/os_img/lqv1d6ndk1jrxnhl7pz4.jpg',
  
  // Unified Goal Video Poster for all YouTube highlights
  unifiedGoalPoster: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/sfe0vvqt26nhmt5qsviy.jpg',
  
  // Hero & Athlete Cutouts
  osamaCutout: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/pkw3fl5dlnw8x2fubguq.jpg',
  osamaRunningGreen: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/i4yusn13mt8ptudpsjca.jpg',
  osamaTransparent: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/auwthnimty9ifgnz9mno.jpg',
  osamaHeroAsset: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/w3pvz8ex6mqxfbz1zj4t.jpg',
  
  // Executive & Agent Portfolio
  osamaExecutive: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/i9x1jvdyoo051gplli1o.jpg',
  
  // Atmospheric Backdrops
  stadiumDarkLuxury: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/gx5pqpdxkccylsa335xp.jpg',
  goalPosterCelebration: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/j4juowma0p5laserksbt.jpg',
  goalPosterStrike: 'https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/fpydf4eq3yrz2h6yn4uu.jpg',
} as const;

export interface CloudinaryUploadResponse {
  asset_id: string;
  public_id: string;
  version: number;
  version_id: string;
  signature: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  tags: string[];
  bytes: number;
  type: string;
  etag: string;
  placeholder: boolean;
  url: string;
  secure_url: string;
  asset_folder: string;
  display_name: string;
  original_filename: string;
}

/**
 * Upload an image file directly to Cloudinary using the unsigned upload preset
 * @param file The image File or Blob to upload
 * @param customFolder Optional override folder (defaults to 'os_img')
 * @returns Object with secure_url, public_id, and responsive transformed URL
 */
export async function uploadImageToCloudinary(
  file: File | Blob,
  customFolder = CLOUDINARY_CONFIG.assetFolder
): Promise<{
  secure_url: string;
  public_id: string;
  responsive_url: string;
  width: number;
  height: number;
  format: string;
}> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', customFolder);

  const response = await fetch(CLOUDINARY_CONFIG.uploadEndpoint, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Cloudinary upload failed (${response.status}): ${errorText}`);
  }

  const data: CloudinaryUploadResponse = await response.json();
  const responsive_url = getOptimizedCloudinaryUrl(data.secure_url || data.public_id);

  return {
    secure_url: data.secure_url,
    public_id: data.public_id,
    responsive_url,
    width: data.width,
    height: data.height,
    format: data.format,
  };
}

/**
 * Generate an optimized responsive Cloudinary transformation URL
 * @param publicIdOrUrl Either a Cloudinary public_id (e.g. 'os_img/abc123') or a full secure_url
 * @param options Optional transformations (width, height, crop, quality, format)
 */
export function getOptimizedCloudinaryUrl(
  publicIdOrUrl: string,
  options: {
    width?: number;
    height?: number;
    crop?: 'fill' | 'scale' | 'fit' | 'thumb' | 'limit';
    quality?: 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
  } = {}
): string {
  if (!publicIdOrUrl) return '';

  // Data URLs or Blob URLs shouldn't be transformed
  if (publicIdOrUrl.startsWith('data:') || publicIdOrUrl.startsWith('blob:')) {
    return publicIdOrUrl;
  }

  // If already contains Cloudinary base URL
  if (publicIdOrUrl.includes('res.cloudinary.com')) {
    // If it already has f_auto,q_auto and version, it is already optimized
    if (publicIdOrUrl.includes('/f_auto,q_auto/v')) {
      return publicIdOrUrl;
    }

    // Insert f_auto,q_auto right after /upload/
    const uploadIdx = publicIdOrUrl.indexOf('/image/upload/');
    if (uploadIdx !== -1) {
      const base = publicIdOrUrl.substring(0, uploadIdx + 14);
      let afterUpload = publicIdOrUrl.substring(uploadIdx + 14);
      
      // If afterUpload doesn't start with v\d+, add v1/
      if (!/^v\d+\//.test(afterUpload) && !/^f_auto/.test(afterUpload)) {
        afterUpload = `v1/${afterUpload}`;
      }
      if (!afterUpload.startsWith('f_auto')) {
        return `${base}f_auto,q_auto/${afterUpload}`;
      }
      return publicIdOrUrl;
    }
  }

  // If publicId was passed (e.g. 'os_img/pkw3fl5dlnw8x2fubguq')
  const cleanId = publicIdOrUrl.startsWith('/') ? publicIdOrUrl.slice(1) : publicIdOrUrl;
  const transforms: string[] = [
    `f_${options.format || 'auto'}`,
    `q_${options.quality || 'auto'}`,
  ];

  if (options.width) transforms.push(`w_${options.width}`);
  if (options.height) transforms.push(`h_${options.height}`);
  if (options.crop) transforms.push(`c_${options.crop}`);

  const transformString = transforms.join(',');
  return `${CLOUDINARY_CONFIG.baseUrl}/${transformString}/v1/${cleanId}`;
}
