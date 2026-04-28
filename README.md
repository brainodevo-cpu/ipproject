# FraudGuard AI - Local Setup & Usage Guide

FraudGuard AI is a production-grade credit card fraud detection dashboard that uses real-time AI to analyze transactions and visualize system performance.

## 🚀 Getting Started Locally

Follow these steps to get the project running on your machine:

1. **Extract the Project**: Unzip the downloaded file into a directory of your choice.
2. **Open in VS Code**: Open Visual Studio Code, go to `File > Open Folder...`, and select the project folder.
3. **Install Dependencies**:
   Open the terminal in VS Code (Ctrl+`) and run:
   ```bash
   npm install
   ```
4. **Configure Environment Variables**:
   Create a file named `.env.local` in the root of the project and add your Google AI API key:
   ```env
   GEMINI_API_KEY=your_google_ai_api_key_here
   ```
   *You can get a key from the [Google AI Studio](https://aistudio.google.com/).*
5. **Run the Development Server**:
   ```bash
   npm run dev
   ```
6. **View the App**: Open [http://localhost:9002](http://localhost:9002) in your browser.

## 📊 How the Dashboard Works

### Real-Time Interaction
Unlike static dashboards, this app is **dynamic**:
*   **New Transaction Analysis**: When you submit a transaction on the "Overview" page, the result is saved to a local simulated database.
*   **Dynamic Graphs**: The "Performance" page calculates Precision, Recall, and F1 scores by combining your live inputs with an 85,000-record baseline dataset.
*   **AI Explanations**: Click "Generate AI Risk Explanation" after a prediction to see Genkit analyze exactly why a transaction was flagged.

## 🛠️ Project Structure

- `src/app`: Next.js App Router (Pages & API Routes).
- `src/components`: UI components built with ShadCN and Tailwind CSS.
- `src/ai`: Genkit AI flows (Data cleaning & Anomaly explanation).
- `src/lib`: Database simulation logic and mock model data.

## 🧪 Testing Fraud
To see the graphs move and trigger a "Fraud" detection, try entering:
- **Amount**: 15000
- **V1**: -6.5
- **V3**: -4.2
