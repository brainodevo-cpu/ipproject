# **App Name**: FraudGuard AI

## Core Features:

- Transaction Input & Prediction Display: Provide a user interface for entering new transaction details and displaying the real-time fraud prediction (fraud / not fraud) along with its associated probability score from the trained model.
- AI-powered Anomaly Explainer Tool: A generative AI tool that analyzes specific transaction features identified as fraudulent and provides clear, natural language explanations as to why the system flagged them.
- Interactive Fraud Probability Visualization: Visually represent the fraud probability of a submitted transaction using an intuitive graphical element such as a dynamic gauge or a color-coded indicator.
- Model Performance Dashboard: Display a dashboard summarizing the performance metrics (Accuracy, Precision, Recall, F1 Score, ROC-AUC) of all trained machine learning models, highlighting the best-performing model based on the F1 score. Includes interactive visualizations like ROC curves and Confusion Matrices.
- Historical Transaction Log: Browse a paginated table of all previously analyzed transactions, including their input data, predicted outcome, and timestamp, retrieved from the SQLite database via the backend API.
- Dynamic Dataset Preview: Display a summarized view or a sample of the raw and preprocessed dataset, allowing users to understand the data the fraud detection models were trained on.

## Style Guidelines:

- Primary color: A deep, authoritative blue (#1F4A73) conveying security and professionalism, serving as a key branding element and for important UI components.
- Background color: A very light, desaturated blue-gray (#ECF1F6) to ensure clarity and provide a clean canvas for data and interactive elements.
- Accent color: A bright and energetic aqua-blue (#17BFBF) to highlight alerts, interactive elements, and call-to-action buttons, drawing attention without being overly aggressive.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, tech-savvy, and precise feel, suitable for titles and prominent text.
- Body font: 'Inter' (sans-serif) for its neutral, readable, and objective appearance, ideal for detailed information, labels, and longer text passages.
- Utilize clear and thematic icons such as a red alert symbol (🚨) for detected fraud and a green checkmark (✅) for safe transactions, ensuring instant visual recognition of transaction status.
- Integrate a consistent set of security, warning, and success-related icons across the application for visual clarity and intuitive navigation.
- Adopt a clean, structured, and responsive dashboard-like layout with clear separation of sections for data input, predictions, and model performance. Prioritize readability of tabular data and visualizations.
- Incorporate subtle animations for feedback on user actions like form submission, prediction loading, and data updates, enhancing the user experience without distraction.