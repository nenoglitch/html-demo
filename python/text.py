from fastapi import FastAPI
app = FastAPI()

@app.get("/")
def hello():
    return {"ok": 1}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("test:app", host="127.0.0.1", port=8000)
