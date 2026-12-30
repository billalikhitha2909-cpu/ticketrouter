
FROM python:3.11-slim

WORKDIR /app

ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1

# Install application dependencies
COPY requirements-serve.txt .

RUN pip install --no-cache-dir -r requirements-serve.txt

# Install CPU-only PyTorch
RUN pip install --no-cache-dir \
    torch --index-url https://download.pytorch.org/whl/cpu

# Copy backend and model source code
COPY app/ ./app/
COPY src/ ./src/

# Download the public, versioned production model release. The artifact is
# intentionally not stored in Git, so it must be fetched during image builds.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl unzip \
    && curl -fsSL \
        https://github.com/billalikhitha2909-cpu/ticketrouter/releases/download/model-v1.0.0/ticketrouter-model-v1.zip \
        -o /tmp/ticketrouter-model.zip \
    && mkdir -p models \
    && unzip -q /tmp/ticketrouter-model.zip -d models \
    && test -f models/config.json \
    && test -f models/model.pt \
    && test -f models/featurizer.json \
    && rm /tmp/ticketrouter-model.zip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Render provides PORT at runtime
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
