from sqlalchemy import Column, Integer, String, Boolean
from .database import Base


class FeatureFlag(Base):
    __tablename__ = "feature_flags"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    enabled = Column(Boolean, default=False)


class RemoteConfig(Base):
    __tablename__ = "remote_configs"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, nullable=False)
    value = Column(String, nullable=False)

    rollout = Column(Integer, default=100)          # 0–100%
    target_segment = Column(String, default="all")  # all / beta / admin


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False)
    segment = Column(String, default="default")  # default / beta / admin