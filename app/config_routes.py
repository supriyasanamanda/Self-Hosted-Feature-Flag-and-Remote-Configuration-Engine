from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .database import get_db
from .models import RemoteConfig
from .websocket_manager import manager

router = APIRouter()


# -------------------------
# GET ALL CONFIGS
# -------------------------
@router.get("/")
def get_configs(db: Session = Depends(get_db)):

    configs = db.query(RemoteConfig).all()

    return {
        c.key: {
            "value": c.value,
            "rollout": c.rollout,
            "segment": c.target_segment
        }
        for c in configs
    }


# -------------------------
# CREATE / UPDATE CONFIG
# -------------------------
@router.post("/")
async def create_or_update_config(data: dict, db: Session = Depends(get_db)):

    config = db.query(RemoteConfig).filter(RemoteConfig.key == data["key"]).first()

    if config:
        config.value = data["value"]
        config.rollout = data.get("rollout", 100)
        config.target_segment = data.get("segment", "all")
    else:
        config = RemoteConfig(
            key=data["key"],
            value=data["value"],
            rollout=data.get("rollout", 100),
            target_segment=data.get("segment", "all")
        )
        db.add(config)

    db.commit()

    updated = get_configs(db)

    await manager.broadcast({
        "type": "config_update",
        "data": updated
    })

    return updated