from fastapi import APIRouter
from sqlalchemy.orm import Session

from .database import SessionLocal
from .models import FeatureFlag
from .websocket_manager import manager

router = APIRouter()


@router.get("/")
def get_flags():

    db: Session = SessionLocal()

    flags = db.query(FeatureFlag).all()

    result = {}

    for flag in flags:
        result[flag.name] = flag.enabled

    db.close()

    return result


@router.post("/")
async def create_flag(data: dict):

    db: Session = SessionLocal()

    existing = (
        db.query(FeatureFlag)
        .filter(FeatureFlag.name == data["name"])
        .first()
    )

    if existing:

        existing.enabled = data["enabled"]

    else:

        new_flag = FeatureFlag(
            name=data["name"],
            enabled=data["enabled"]
        )

        db.add(new_flag)

    db.commit()

    flags = db.query(FeatureFlag).all()

    result = {}

    for flag in flags:
        result[flag.name] = flag.enabled

    await manager.broadcast({
        "type": "flag_update",
        "data": result
    })

    db.close()

    return result