import base64
from google import genai
from db import update_chapter_images

def generate_panel_image(prompt, art_style, villain_name=None):
    if villain_name:
        full_prompt = f"{prompt}, Villain character: {villain_name}, wearing dark dramatic costume, consistent with previous panels, manga style, black and white, high contrast ink, {art_style}, professional manga illustration, no color, pen and ink"
    else:
        full_prompt = f"{prompt}, manga style, black and white, high contrast ink, {art_style}, professional manga illustration, no color, pen and ink"
    
    client = genai.Client()
    try:
        result = client.models.generate_images(
            model='imagen-4.0-generate-001',
            prompt=full_prompt,
            config=genai.types.GenerateImagesConfig(
                number_of_images=1,
                aspect_ratio="1:1"
            )
        )
        # Using image_bytes property of GenerateImage resulting object
        image_bytes = result.generated_images[0].image.image_bytes
        return base64.b64encode(image_bytes).decode('utf-8')
    except Exception as e:
        print(f"Error generating image for prompt: {prompt[:50]}... Error: {e}")
        return None

def generate_all_panels(chapter_id, panels, art_style, villain_name, progress_dict, session_id):
    panel_images = []
    
    progress_dict[session_id] = {
        "current_panel": 0,
        "total_panels": len(panels),
        "status": "generating"
    }

    for idx, panel in enumerate(panels):
        progress_dict[session_id]["current_panel"] = idx + 1
        
        try:
            img_b64 = generate_panel_image(panel['image_prompt'], art_style, villain_name if idx > 0 or villain_name else None)
            panel_images.append(img_b64)
        except Exception as e:
            print(f"Failed to generate panel {idx+1}: {e}")
            panel_images.append(None)
    
    update_chapter_images(chapter_id, panel_images)
    
    progress_dict[session_id] = {
        "current_panel": len(panels),
        "total_panels": len(panels),
        "status": "done"
    }
    
    return panel_images
