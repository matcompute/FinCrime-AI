# FinCrime AI 🕸️🏦

**Anti-Money Laundering (AML) Graph Intelligence Platform**

FinCrime AI is a sophisticated financial surveillance tool designed to detect complex money laundering schemes through graph-based relationship analysis. By modeling transactions as a network, the platform identifies "Rings," "Cycles," and "Hubs" that traditional linear analysis tools miss.

## 🚀 Key Features

*   **Force-Directed Graph Visualization:** Interactive 2D/3D visualization of transaction networks using physics-based simulations.
*   **Automated Cycle Detection:** Uses NetworkX algorithms to identify circular flows of money (A -> B -> C -> A), a primary indicator of "Layering" in money laundering.
*   **Centrality & Hub Analysis:** Flags "High-Centrality" nodes that act as intermediaries for multiple transaction paths (Smurfing/Structuring).
*   **Real-time Threat Scoring:** Automatically assigns risk scores to nodes based on their connectivity patterns and transaction velocity.
*   **Interactive Investigation:** Allows investigators to drill down into specific nodes to view neighbor relationships and risk metrics.

## 🛠️ Technology Stack

*   **Graph Engine:** NetworkX (Python)
*   **Visualization:** React-Force-Graph (WebGL/HTML5 Canvas)
*   **Backend:** FastAPI
*   **Frontend:** React, TypeScript, Vite, Lucide-Icons

## ⚙️ Setup & Installation

### 1. Backend
1. Navigate to `/backend`.
2. Install dependencies: `pip install -r requirements.txt`
3. Start the API: `python -m uvicorn app.main:app --port 8005 --reload`

### 2. Frontend
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`
3. Start the UI: `npm run dev -- --port 5175`
4. Access the dashboard at `http://localhost:5175`.

## 📈 Industry Impact
FinCrime AI addresses the "Connectivity Gap" in modern FinTech. It proves mastery of **Graph Data Science**, a highly specialized field used by Tier-1 banks and national financial intelligence units to combat organized crime.
