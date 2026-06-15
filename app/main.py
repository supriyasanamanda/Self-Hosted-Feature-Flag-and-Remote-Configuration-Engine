from app.database import engine
from app.models import Base
from fastapi import FastAPI,WebSocket
from fastapi.middleware.cors import CORSMiddleware
from app.websocket_manager import manager
from app.feature_routes import router as feature_router
from app.config_routes import router as config_router

app = FastAPI(title="Feature Flag Engine")
Base.metadata.create_all(bind=engine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    feature_router,
    prefix="/flags",
    tags=["Flags"]
)

app.include_router(
    config_router,
    prefix="/configs",
    tags=["Configs"]
)

@app.websocket("/ws")
async def websocket_endpoint(websocket:WebSocket):

    await manager.connect(websocket)

    try:
        while True:
            await websocket.receive_text()

    except:
        manager.disconnect(websocket)

@app.get("/")
def home():
    return {"message":"Feature Flag Engine Running"}