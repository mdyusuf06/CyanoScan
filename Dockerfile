FROM python:3.11-slim
WORKDIR /srv
COPY backend/requirements.txt backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt
COPY backend backend
COPY dist dist
ENV CYANO_DATA=/data
CMD ["python","-m","uvicorn","server:app","--app-dir","backend","--host","0.0.0.0","--port","8000"]
