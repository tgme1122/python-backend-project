from fastapi import APIRouter
from database import getConnection
from model.models import QarzCreate

router = APIRouter(prefix="/qarzlar", tags=["Qarzlar"])

@router.post("/")
def create_qarz(data: QarzCreate):
    conn = getConnection()
    cur = conn.cursor()
    cur.execute("INSERT INTO qarz (qarzdor_id, miqdor) VALUES (%s, %s)", (data.qarzdor_id, data.miqdor))
    conn.commit()
    cur.close()
    conn.close()
    return {"status": "ok"}

@router.get("/{qarzdor_id}")
def get_debts(qarzdor_id: int):
    conn = getConnection()
    cur = conn.cursor()
    # Qarz va to'lovlarni ko'rish uchun
    cur.execute("""
        SELECT q.*, 
               COALESCE(SUM(t.summa), 0) as tolangan_summa,
               q.miqdor - COALESCE(SUM(t.summa), 0) as qolgan_qarz
        FROM qarz q
        LEFT JOIN tolovlar t ON q.qarz_id = t.qarz_id
        WHERE q.qarzdor_id = %s
        GROUP BY q.qarz_id
        ORDER BY q.sana DESC
    """, (qarzdor_id,))
    res = cur.fetchall()
    cur.close()
    conn.close()
    return res