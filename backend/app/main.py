from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.graph_service import GraphService

app = FastAPI(title="FinCrime AI Graph API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

graph_service = GraphService()

@app.get("/api/health")
def health():
    return {"status": "ok", "engine": "NetworkX"}

@app.get("/api/graph")
def get_graph():
    """Returns the full transaction graph and identified suspicious nodes."""
    print("DEBUG: Fetching Graph Data...")
    return graph_service.get_full_analysis()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
