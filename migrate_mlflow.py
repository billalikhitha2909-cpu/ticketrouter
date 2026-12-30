"""Back up the SQLite tracking database before upgrading its schema."""
from pathlib import Path
import sqlite3
import subprocess
import time

database = Path('/var/data/mlflow.db')
if database.exists() and database.stat().st_size:
    backup = database.with_name(f'mlflow-before-3.19-{time.time_ns()}.db')
    with sqlite3.connect(f'file:{database}?mode=ro', uri=True) as source:
        with sqlite3.connect(backup) as destination:
            source.backup(destination)
    subprocess.run(
        ['mlflow', 'db', 'upgrade', f'sqlite:///{database}'], check=True
    )
