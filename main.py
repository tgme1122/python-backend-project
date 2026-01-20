from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from router import qarzdor, qarz, tolov

app = FastAPI(title="Qarz Boshqaruvi API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],

)

app.include_router(qarzdor.router)
app.include_router(qarz.router)
app.include_router(tolov.router)

@app.get("/")
def home():
    return {"message": "Tizim ishlamoqda"}