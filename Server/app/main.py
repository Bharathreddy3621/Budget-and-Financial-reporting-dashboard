from fastapi import FastAPI
from api import api_router
from db.session import engine
from db.base import base 
import models 
import uvicorn

base.metadata.create_all(bind=engine)

app = FastAPI()
app.include_router(api_router)

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)