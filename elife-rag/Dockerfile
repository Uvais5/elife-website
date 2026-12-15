FROM python:3.11-slim

RUN useradd -m -u 1000 user
USER user
ENV HOME=/home/user \
    PATH=/home/user/.local/bin:$PATH \
    PORT=7860 \
    PYTHONUNBUFFERED=1 \
    PIP_DEFAULT_TIMEOUT=120 \
    PIP_RETRIES=6

WORKDIR $HOME/app

# Ultra-slim cloud image (<150MB RAM, zero PyTorch): runs cleanly on 512MB Render/Koyeb/Railway
COPY --chown=user requirements.txt $HOME/app/requirements.txt
RUN pip install --no-cache-dir --default-timeout=120 --retries 6 -r requirements.txt

COPY --chown=user . $HOME/app

EXPOSE 7860

CMD ["sh", "-c", "uvicorn app:app --host 0.0.0.0 --port ${PORT:-7860}"]
