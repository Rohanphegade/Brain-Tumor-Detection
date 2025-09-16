# Brain Tumor MRI Classification

This project provides a web-based interface for detecting and classifying brain tumors from MRI scans using a deep learning model. The system uses a FastAPI backend with an ONNX model for predictions and a responsive frontend for easy interaction.

## Features

- Upload MRI scans through drag-and-drop or file browser
- Real-time image preview
- Instant tumor classification results
- Confidence score for predictions
- Responsive design for all device sizes
- Docker support for easy deployment

## Project Structure

```plaintext
brain_tumor_detection/
├── data/
│   ├── Training/
│   └── Testing/
├── frontend/
│   ├── static/
│   │   ├── css/
│   │   └── js/
│   └── index.html
├── models/
│   └── BrainTumor.onnx
├── src/
│   └── brain_tumor_detection/
│       ├── api/
│       ├── services/
│       └── main.py
├── Dockerfile
├── Dockerfile.frontend
├── docker-compose.yml
├── requirements.txt
└── README.md
```

## Prerequisites

- Python 3.9 or higher
- Docker (optional)
- Web browser

## Installation

### Without Docker

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd brain_tumor_detection
   ```

2. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:

   ```bash
   cd src
   uvicorn brain_tumor_detection.main:app --reload --port 8001
   ```

5. Serve the frontend (using VS Code Live Server or any HTTP server):

   ```bash
   # Example using Python's built-in HTTP server
   cd frontend
   python -m http.server 5500
   ```

### With Docker

1. Build and start the containers:

   ```bash
   docker-compose up --build
   ```

2. Access the application:
   - Frontend: [http://localhost](http://localhost)
   - Backend API: [http://localhost:8001](http://localhost:8001)
   - API Documentation: [http://localhost:8001/docs](http://localhost:8001/docs)

## Usage

1. Open the application in your web browser
2. Upload an MRI scan by either:
   - Dragging and dropping the image onto the upload area
   - Clicking the upload area to browse for files
3. Click "Analyze MRI Scan" to get the prediction
4. View the results showing the tumor classification and confidence score

## API Endpoints

- `POST /predict`
  - Accepts MRI scan images
  - Returns tumor classification and confidence score
  - Supports various image formats

## Model Information

The project uses an ONNX model trained on a dataset of brain MRI scans. The model can classify different types of brain tumors:

- Glioma
- Meningioma
- No tumor
- Pituitary

## Development

### Backend Development

The backend is built with FastAPI and provides:

- Fast inference using ONNX Runtime
- CORS support for frontend integration
- Error handling and validation
- Swagger documentation

### Frontend Development

The frontend is built with vanilla JavaScript and provides:

- Responsive design
- Drag-and-drop file upload
- Real-time image preview
- User-friendly interface

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Dataset source: [Insert Dataset Source]
- Model architecture based on: [Insert Reference]
