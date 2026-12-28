from fastapi import FastAPI
app = FastAPI(title="Clinical SaaS RAG Service", docs_url=None, redoc_url=None)
@app.get('/health')
def health():
    return {"status": "ok", "service": "rag-service", "ready": False}
