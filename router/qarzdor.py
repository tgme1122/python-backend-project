from fastapi import APIRouter, HTTPException
from database import getConnection

router = APIRouter(prefix="/qarzdorlar", tags=["Qarzdorlar"])

@router.post("/")
def create_qarzdor(ism: str, telefon: str):
    conn = getConnection()
    cur = conn.cursor()
    cur.execute("INSERT INTO qarzdor (ism_familiya, telefon_raqam) VALUES (%s, %s)", (ism, telefon))
    conn.commit()
    cur.close()
    conn.close()
    return {"status": "created"}

@router.get("/")
def get_all():
    conn = getConnection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM qarzdor ORDER BY qarzdor_id DESC")
    data = cur.fetchall()
    cur.close()
    conn.close()
    return data

@router.delete("/{id}")
def delete_qarzdor(id: int):
    conn = getConnection()
    cur = conn.cursor()
    try:
        cur.execute("DELETE FROM qarzdor WHERE qarzdor_id = %s", (id,))
        conn.commit()
        return {"message": "O'chirildi"}
    except Exception:
        conn.rollback()
        raise HTTPException(status_code=400, detail="O'chirib bo'lmadi")
    finally:
        cur.close()
        conn.close()