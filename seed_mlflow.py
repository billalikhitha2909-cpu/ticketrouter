"""Restore the repository's saved ticket-router runs on ephemeral storage."""
import json
import shutil
from pathlib import Path
from urllib.parse import urlparse

from mlflow import MlflowClient
from mlflow.entities import Metric, Param

ROOT = Path(__file__).resolve().parent
SEED = ROOT / 'mlflow-seed'
DATA = Path('/var/data')
DATA.mkdir(parents=True, exist_ok=True)
client = MlflowClient(tracking_uri='sqlite:////var/data/mlflow.db')
experiment = client.get_experiment_by_name('ticket-router')
experiment_id = (experiment.experiment_id if experiment else
                 client.create_experiment('ticket-router', artifact_location='mlflow-artifacts:/ticket-router'))
existing = {r.data.tags.get('mlflow.runName'): r
            for r in client.search_runs([experiment_id], max_results=1000)}

for saved in json.loads((SEED / 'ticket-router.json').read_text(encoding='utf-8-sig')):
    run = existing.get(saved['name'])
    if run is None:
        run = client.create_run(experiment_id, start_time=saved['start_time'],
                                tags={'mlflow.runName': saved['name'], 'ticket_router.seed': 'true'})
        client.log_batch(run.info.run_id,
                         params=[Param(p['key'], p['value']) for p in saved['params']],
                         metrics=[Metric(m['key'], m['value'], m['timestamp'], m.get('step', 0))
                                  for m in saved['metrics']])
        client.set_terminated(run.info.run_id, status='FINISHED')
    uri = run.info.artifact_uri
    if uri.startswith('mlflow-artifacts:/'):
        relative = Path(urlparse(uri).path.lstrip('/'))
        if '..' in relative.parts:
            raise ValueError('Invalid artifact path')
        destination = DATA / 'artifacts' / relative
        destination.mkdir(parents=True, exist_ok=True)
        target = destination / saved['artifact']
        if not target.exists():
            shutil.copy2(SEED / saved['artifact'], target)
