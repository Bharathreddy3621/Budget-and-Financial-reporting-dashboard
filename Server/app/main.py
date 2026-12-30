from fastapi import FastAPI
from app.api import api_router
from app.db.session import engine
from app.db.base import base
import app.models
import uvicorn

base.metadata.create_all(bind=engine)

app = FastAPI()
app.include_router(api_router)

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="127.0.0.1", port=8001, reload=True)