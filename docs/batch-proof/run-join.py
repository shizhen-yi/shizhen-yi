"""Same item, different run. Reproduce the six joins with Python 3.9+.

Run python3 run-join.py or python3 run-join.py 27.
All rows are fictional. The database lives in memory. No network calls.
"""
import argparse
import sqlite3


def measure(db, pool, scoped):
    # Always start from B's questions. Keep unanswered rows visible.
    return db.execute("""
        WITH joined AS (
          SELECT q.item, r.answer, q.n * 2 AS expected
          FROM questions AS q
          LEFT JOIN replies AS r
            ON r.pool = ? AND r.item = q.item
           AND (? = 0 OR r.run = q.run)
          WHERE q.run = 'B'
        )
        SELECT count(*),
               count(answer),
               count(DISTINCT CASE WHEN answer IS NOT NULL THEN item END),
               count(*) - count(answer),
               sum(answer <> expected)
        FROM joined
    """, (pool, int(scoped))).fetchone()


def replay(size):
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA temp_store = MEMORY")
    db.executescript("""
        CREATE TABLE questions(
          run TEXT NOT NULL, item INTEGER NOT NULL, n INTEGER NOT NULL,
          PRIMARY KEY (run, item)
        );
        CREATE TABLE replies(
          pool TEXT NOT NULL, run TEXT NOT NULL, item INTEGER NOT NULL,
          answer INTEGER NOT NULL, PRIMARY KEY (pool, item, run)
        );
    """)
    db.executemany("INSERT INTO questions VALUES (?,?,?)", (
        (run, i, i + int(run == 'B' and i % 10 == 0))
        for run in ('A', 'B') for i in range(1, size + 1)
    ))
    db.executescript("""
        INSERT INTO replies SELECT run, run, item, n*2 FROM questions;
        INSERT INTO replies SELECT 'both', run, item, n*2 FROM questions;
        INSERT INTO replies SELECT 'relabeled', 'B', item, n*2
          FROM questions WHERE run = 'A';
    """)
    stale = size // 10
    cases = [
        ("A", False, (size, size, size, 0, stale)),
        ("both", False, (size * 2, size * 2, size, 0, stale)),
        ("A", True, (size, 0, 0, size, None)),
        ("B", True, (size, size, size, 0, 0)),
        ("both", True, (size, size, size, 0, 0)),
        ("relabeled", True, (size, size, size, 0, stale)),
    ]
    print("pool  key  rows  pairs  covered_items  missing  wrong_pairs")
    for pool, scoped, expected in cases:
        result = measure(db, pool, scoped)
        if result != expected:
            raise SystemExit(f"Unexpected result for {(pool, scoped)} -> {result}")
        print(pool, "run+item" if scoped else "item",
              *("n/a" if x is None else x for x in result), sep="  ")
    correct, pairs, distinct_pairs = db.execute("""
        WITH mixed AS (
          SELECT q.item, q.n, r.answer
          FROM questions AS q JOIN replies AS r
            ON r.pool = 'both' AND r.item = q.item
          WHERE q.run = 'B'
        )
        SELECT sum(answer = n*2), count(*),
               (SELECT count(*) FROM (SELECT DISTINCT item, answer FROM mixed))
        FROM mixed
    """).fetchone()
    if (correct, pairs, distinct_pairs) != (2*size-stale, 2*size, size+stale):
        raise SystemExit("Unexpected mixed-file totals")
    print(f"Mixed files -> {correct}/{pairs} correct pairs, "
          f"{distinct_pairs} distinct (item, answer) pairs")
    for run, item, n in db.execute("""
        SELECT run, item, n FROM questions WHERE item IN (10,11)
        ORDER BY item, run
    """):
        print(f"{run} item {item} -> double {n} = {n*2}")
    db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rows", nargs="?", type=int, default=50_000)
    args = parser.parse_args()
    if not 10 <= args.rows <= 50_000:
        parser.error("Use 10 to 50000 questions per run.")
    replay(args.rows)
