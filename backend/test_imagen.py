from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

client = genai.Client()
try:
    result = client.models.generate_images(
        model='imagen-3.0-generate-002',
        prompt='A tiny black cat in a giant cup of coffee, manga style',
        config=genai.types.GenerateImagesConfig(
            number_of_images=1,
            aspect_ratio='1:1'
        )
    )
    # Check what type the result is and print available methods/attributes
    img = result.generated_images[0]
    print(dir(img))
    print(dir(img.image))
    # attempt to get bytes
    bytes_data = img.image.image_bytes
    print("Success, bytes length:", len(bytes_data))
except Exception as e:
    import traceback
    traceback.print_exc()
