import os
import requests
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse

load_dotenv()
app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

LLM_API_KEY = os.getenv("LLM_API_KEY")
LLM_BASE_URL = os.getenv("LLM_BASE_URL")
LLM_MODEL_NAME = os.getenv("LLM_MODEL_NAME")


@app.post("/api/detect")
async def detect_image(file: UploadFile = File(...)):
    return {"boxes": [{"class": "测试物体", "conf": 0.92, "x1": 10, "y1": 10, "x2": 200, "y2": 200}]}


@app.post("/api/llm")
async def llm_chat(payload: dict):
    if not LLM_API_KEY:
        return JSONResponse({"error": "未配置 LLM_API_KEY"}, status_code=400)
    prompt = payload.get("prompt", "")
    resp = requests.post(
        f"{LLM_BASE_URL}/chat/completions",
        headers={
            "Authorization": f"Bearer {LLM_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": LLM_MODEL_NAME,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.7
        },
        timeout=30
    )
    return resp.json()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000)
