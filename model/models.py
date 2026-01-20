from pydantic import BaseModel

class QarzdorBase(BaseModel):
    ism_familiya: str
    telefon_raqam: str

class QarzdorCreate(QarzdorBase):
    pass

class QarzCreate(BaseModel):
    qarzdor_id: int
    miqdor: float

class TolovRequest(BaseModel):
    qarzdor_id: int
    summa: float