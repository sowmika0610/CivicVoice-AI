
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from ai_engine import ask_ai
from app.routes.complaints import router as complaints_router

# Create the FastAPI application FIRST
app = FastAPI(
    title="CivicVoice AI API",
    description="Backend for CivicVoice AI",
    version="1.1.0"
)

app.include_router(complaints_router)



class ChatRequest(BaseModel):
    message: str = Field(
        min_length=1,
        max_length=2000
    )


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "CivicVoice AI backend is running!"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/v1/models")
def list_models():
    return {
        "object": "list",
        "data": [
            {
                "id": "civicvoice-local-v1",
                "object": "model",
                "owned_by": "civicvoice"
            }
        ]
    }


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        answer = ask_ai(request.message)

        return {
            "status": "success",
            "question": request.message,
            "answer": answer
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to process your question."
        )
