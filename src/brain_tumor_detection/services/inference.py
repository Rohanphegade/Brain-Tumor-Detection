import io
import numpy as np
from PIL import Image
import onnxruntime as ort

# Load ONNX model once globally
import os

# Get the absolute path to the models directory
# Calculate path to models directory from current file
current_dir = os.path.dirname(__file__)
src_dir = os.path.dirname(os.path.dirname(os.path.dirname(current_dir)))
models_dir = os.path.join(src_dir, "models")
model_path = os.path.join(models_dir, "BrainTumor.onnx")

# Load ONNX model with absolute path
session = ort.InferenceSession(model_path, providers=["CPUExecutionProvider"])
input_name = session.get_inputs()[0].name

# ✅ Function to preprocess the image correctly


def preprocess_image(file_bytes: bytes):
    try:
        # Open and convert image to RGB (3 channels)
        image = Image.open(io.BytesIO(file_bytes)).convert("RGB")
        image = image.resize((150, 150))  # Resize to 150x150
        image_np = np.array(image, dtype=np.float32) / 255.0  # Normalize
        image_np = np.expand_dims(image_np, axis=0)  # (1, 150, 150, 3)
        return image_np
    except Exception as e:
        raise RuntimeError(f"Preprocessing failed: {str(e)}")

# ✅ Prediction function


def predict(file):
    try:
        # 👉 FastAPI UploadFile object
        image_bytes = file.file.read() if hasattr(file, "file") else file

        input_tensor = preprocess_image(image_bytes)
        result = session.run(None, {input_name: input_tensor})
        prediction = np.argmax(result[0])
        confidence = float(np.max(result[0]))

        labels = [
            "Glioma Tumor",
            "Meningioma Tumor",
            "No Tumor",
            "Pituitary Tumor"
        ]
        return {
            "class": labels[prediction],
            "confidence": confidence
        }

    except Exception as e:
        return {"error": f"Prediction failed: {str(e)}"}
