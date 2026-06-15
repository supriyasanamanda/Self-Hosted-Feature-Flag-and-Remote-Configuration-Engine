from pydantic import BaseModel

class FlagCreate(BaseModel):
    name:str
    enabled:bool

class ConfigCreate(BaseModel):
    key:str
    value:str