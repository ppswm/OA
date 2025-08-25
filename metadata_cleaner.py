import os
import sys
from PIL import Image

# Optional: Suppress DecompressionBombWarning if you expect to process extremely large images
# and understand the risks. By default, Pillow protects against potential DoS attacks.
# from PIL import warnings
# warnings.simplefilter('ignore', Image.DecompressionBombWarning) # Use with caution

def strip_metadata_and_save(image_path):
    """
    Opens an image, strips its metadata, and saves it back, overwriting the original.
    Preserves essential information like ICC profile and PNG transparency.
    """
    try:
        original_image = Image.open(image_path)
        original_format = original_image.format  # e.g., 'JPEG', 'PNG'
        original_mode = original_image.mode
        original_size = original_image.size

        # Parameters to preserve or set during save
        save_params = {}

        # Preserve ICC profile if it exists (important for color consistency)
        if 'icc_profile' in original_image.info:
            save_params['icc_profile'] = original_image.info['icc_profile']

        # Handle PNG-specific information
        if original_format == 'PNG':
            if 'transparency' in original_image.info:
                save_params['transparency'] = original_image.info['transparency']
            # 'optimize=True' can help reduce PNG file size by trying different settings
            save_params['optimize'] = True
        
        # Handle JPEG-specific information
        if original_format == 'JPEG':
            # Set a high quality for JPEGs (Pillow's default is 75)
            save_params['quality'] = 95
            # Explicitly provide empty EXIF data to ensure it's removed
            save_params['exif'] = b""

        # Create a new image with the original pixel data.
        # Pasting the original image onto a new blank image effectively copies pixel data
        # while allowing us to control what metadata gets saved with the new image.
        new_image = Image.new(original_mode, original_size)
        new_image.paste(original_image, (0,0))

        # Save the new image, overwriting the original file.
        # Explicitly pass the original format to ensure it's saved correctly.
        new_image.save(image_path, format=original_format, **save_params)
        print(f"  Successfully cleaned: {os.path.basename(image_path)}")

    except Image.DecompressionBombWarning as e:
        # Pillow raises this if an image is excessively large, to prevent potential DoS.
        print(f"Error processing {os.path.basename(image_path)}: Image is potentially a decompression bomb (too large). {e}")
    except FileNotFoundError:
        print(f"Error: File not found at {image_path}")
    except Exception as e:
        print(f"Error processing {os.path.basename(image_path)}: {e}")

def process_images_in_folder(folder_path):
    """
    Recursively finds and processes .png, .jpg, .jpeg images in the given folder.
    """
    if not os.path.isdir(folder_path):
        print(f"Error: Folder not found at '{folder_path}'")
        sys.exit(1)

    print(f"Starting metadata cleaning process for images in: {folder_path}")
    print("IMPORTANT: This script will OVERWRITE original image files.")
    print("Please ensure you have a backup of your images before proceeding.
")
    
    processed_files_count = 0
    image_extensions = ('.png', '.jpg', '.jpeg')

    for root, _, files in os.walk(folder_path):
        for filename in files:
            if filename.lower().endswith(image_extensions):
                file_path = os.path.join(root, filename)
                print(f"Processing {file_path}...")
                strip_metadata_and_save(file_path)
                processed_files_count += 1
    
    if processed_files_count == 0:
        print(f"\nNo image files ({', '.join(image_extensions)}) found in '{folder_path}' or its subdirectories.")
    else:
        print(f"\nFinished processing. Cleaned metadata from {processed_files_count} image file(s).")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python metadata_cleaner.py <path_to_image_folder>")
        print("Example: python metadata_cleaner.py \"D:/project/public/images\"")
        sys.exit(1)
    
    target_folder = sys.argv[1]
    process_images_in_folder(target_folder) 