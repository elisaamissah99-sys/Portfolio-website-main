import os
from PIL import Image

def optimize_image(image_path, max_width=800, quality=85):
    try:
        if not os.path.exists(image_path):
            print(f"File not found: {image_path}")
            return

        img = Image.open(image_path)
        print(f"Original size: {img.size}, format: {img.format}")

        # Calculate new height to maintain aspect ratio
        width, height = img.size
        if width > max_width:
            new_height = int((max_width / width) * height)
            img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
            print(f"Resized to: {img.size}")
        
        # Save optimize
        img.save(image_path, optimize=True, quality=quality)
        print(f"Optimized: {image_path}")

    except Exception as e:
        print(f"Error optimizing {image_path}: {e}")

if __name__ == "__main__":
    # Optimize portfolio image
    optimize_image("assets/images/portfolio-image.jpg", max_width=800)
    
    # Optimize contact image
    optimize_image("assets/images/contact1.png", max_width=600)
    
    print("Image optimization complete.")
