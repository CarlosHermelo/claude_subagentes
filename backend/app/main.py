# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import f1_exemplo

app = FastAPI(
    title="Gestor de Cobro API",
    version="1.0.0",
    description="API Backend - Gestor de Cobro de Cursos Universitarios"
)

# CORS - Permitir requests desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(
    f1_exemplo.router,
    prefix="/api/v1/f1-exemplo",
    tags=["f1-exemplo"]
)

@app.get("/")
def root():
    return {"message": "API Gestor de Cobro - Running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
