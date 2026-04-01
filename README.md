# Centivo: Micro-Donations for a Greater Impact

**Centivo** is an automated micro-donation platform designed to turn everyday transactions into collective power for social good. By seamlessly linking your bank account, Centivo rounds up your purchases and directs the spare change toward curated charity pools, making philanthropy effortless, transparent, and impactful.

---

## 🚀 Key Features

-   **🔗 Seamless Banking Integration**: Securely connect any bank account via **Plaid** to monitor real-time transactions.
-   **📈 Automated Micro-Donations**: Effortlessly contribute by rounding up transactions or setting automated donation rules.
-   **🏊 Charity Pools**: Join community-driven pools focused on critical causes like education, healthcare, and environmental sustainability.
-   **🔒 Enterprise-Grade Security**: Built with **FastAPI** and **Angular**, utilizing JWT for secure authentication and Plaid for encrypted financial data.
-   **📊 Impact Dashboard**: Track your contributions and visualize the collective impact of the Centivo community.

---

## 🛠️ Tech Stack

### Backend
-   **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python 3.10+)
-   **ORM**: [SQLAlchemy](https://www.sqlalchemy.org/)
-   **Database**: SQLite (Development) / PostgreSQL (Production)
-   **External APIs**: [Plaid API](https://plaid.com/docs/) for financial data.

### Frontend
-   **Framework**: [Angular 17+](https://angular.io/)
-   **Language**: TypeScript
-   **Styling**: Vanilla CSS / SCSS
-   **State Management**: RxJS

---

## 🚦 Getting Started

### Prerequisites

-   **Python 3.10+** & `pip`
-   **Node.js 18+** & `npm`
-   **Plaid Developer Account** (API keys required for bank integration)

### Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Set up a virtual environment:
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Copy and configure environment variables:
    ```bash
    cp .env.example .env
    ```
    Edit `.env` and add your:
    - `SECRET_KEY` - Generate a random secret key
    - `PLAID_CLIENT_ID` & `PLAID_SECRET` - From [Plaid Dashboard](https://dashboard.plaid.com/)
    - `FEATHERLESS_API_KEY` - For AI features (optional)
5.  Run the application:
    ```bash
    uvicorn app.main:app --reload
    ```
    API will be available at `http://localhost:8000/`

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    ng serve
    ```
    Access the application at `http://localhost:4200/`

**Note:** To change the backend API URL, edit `frontend/src/environments/environment.ts`

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for more details on how to get involved.

---

*Transforming change into progress.*

---

## 🔗 Connect

-   **GitHub**: [https://github.com/esskslifetech](https://github.com/esskslifetech)
-   **X (Twitter)**: [https://x.com/esskslifetech](https://x.com/esskslifetech)
-   **YouTube**: [https://www.youtube.com/@ESS-KS](https://www.youtube.com/@ESS-KS)
