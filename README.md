# Image Print Processing

This is a full-stack web application for processing images, including background removal and upscaling.

## ✨ Features

- **Next.js 14 Frontend:** Responsive UI with authentication, image uploading, and a user dashboard.
- **FastAPI Backend:** High-performance API for image processing, user management, and Stripe integration.
- **Image Processing:**
  - Background removal with `rembg`.
  - 4x upscaling with `Pillow`.
- **Stripe Integration:** Subscription tiers with usage tracking.
- **PostgreSQL Database:** Manages user data, image records, and subscription status.
- **Dockerized:** Easy to set up and deploy.

## 🚀 Getting Started

### Prerequisites

- Docker
- Docker Compose

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/image-print-processing.git
    cd image-print-processing
    ```
2.  **Set up environment variables:**

    Create `.env` files in the `frontend` and `backend` directories by copying the `.env.example` files and filling in the required values.

3.  **Build and run the application:**
    ```bash
    docker-compose up --build
    ```
4.  **Access the application:**

    - Frontend: `http://localhost:3000`
    - Backend API Docs: `http://localhost:8000/docs`

## 🐳 Docker

The application is fully containerized. The `docker-compose.yml` file defines the services for the frontend, backend, and database.
