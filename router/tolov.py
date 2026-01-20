def process_debt_repayment(cur, qarzdor_id: int, kelgan_summa: float):
    cur.execute(
        """
        SELECT qarz_id, miqdor
        FROM qarz
        WHERE qarzdor_id = %s AND holat = false
        ORDER BY sana ASC
        """,
        (qarzdor_id,)
    )

    debts = cur.fetchall()
    qoldiq_summa = kelgan_summa

    for qarz_id, miqdor in debts:
        if qoldiq_summa <= 0:
            break

        cur.execute(
            """
            SELECT COALESCE(SUM(summa), 0)
            FROM tolovlar
            WHERE qarz_id = %s
            """,
            (qarz_id,)
        )
        tolangan = cur.fetchone()[0]
        qolgan_qarz = miqdor - tolangan

        if qolgan_qarz <= 0:
            cur.execute(
                "UPDATE qarz SET holat = true WHERE qarz_id = %s",
                (qarz_id,)
            )
            continue

        if qoldiq_summa >= qolgan_qarz:
            # to‘liq yopish
            cur.execute(
                "INSERT INTO tolovlar (summa, qarz_id) VALUES (%s, %s)",
                (qolgan_qarz, qarz_id)
            )
            cur.execute(
                "UPDATE qarz SET holat = true WHERE qarz_id = %s",
                (qarz_id,)
            )
            qoldiq_summa -= qolgan_qarz
        else:
            # qisman to‘lov
            cur.execute(
                "INSERT INTO tolovlar (summa, qarz_id) VALUES (%s, %s)",
                (qoldiq_summa, qarz_id)
            )
            qoldiq_summa = 0
            break

    return qoldiq_summa
