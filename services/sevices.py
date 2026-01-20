from database import getConnection


class PaymentService:
    @staticmethod
    def process_fifo_payment(qarzdor_id: int, kelgan_summa: float):
        conn = getConnection()
        cur = conn.cursor()
        try:
            cur.execute("""
                SELECT q.qarz_id, q.miqdor, COALESCE(SUM(t.summa), 0) as tolangan
                FROM qarz q
                LEFT JOIN tolovlar t ON q.qarz_id = t.qarz_id
                WHERE q.qarzdor_id = %s AND q.holat = false
                GROUP BY q.qarz_id, q.miqdor, q.sana
                ORDER BY q.sana ASC
            """, (qarzdor_id,))

            debts = cur.fetchall()
            qoldiq_summa = kelgan_summa

            for debt in debts:
                if qoldiq_summa <= 0: break

                qarz_id = debt['qarz_id']
                boshlangich_qarz = debt['miqdor']
                tolangan_hozircha = debt['tolangan']

                haqiqiy_qoldiq_qarz = boshlangich_qarz - tolangan_hozircha

                if haqiqiy_qoldiq_qarz <= 0:
                    continue

                if qoldiq_summa >= haqiqiy_qoldiq_qarz:
                    cur.execute("INSERT INTO tolovlar (summa, qarz_id) VALUES (%s, %s)",
                                (haqiqiy_qoldiq_qarz, qarz_id))
                    cur.execute("UPDATE qarz SET holat = true WHERE qarz_id = %s", (qarz_id,))
                    qoldiq_summa -= haqiqiy_qoldiq_qarz
                else:
                    cur.execute("INSERT INTO tolovlar (summa, qarz_id) VALUES (%s, %s)",
                                (qoldiq_summa, qarz_id))
                    qoldiq_summa = 0
                    break

            conn.commit()
            return qoldiq_summa
        except Exception as e:
            conn.rollback()
            print(f"Xato: {e}")
            raise e
        finally:
            cur.close()
            conn.close()