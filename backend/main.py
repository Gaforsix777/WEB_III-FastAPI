from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
import os
from datetime import datetime

app = FastAPI(title="API Gestión de Condominios", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "../db.json"

def read_db():
    try:
        with open(DB_PATH, "r") as f:
            return json.load(f)
    except:
        return {"residentes": [], "apartamentos": [], "cuotas": [], "quejas": [], "anuncios": []}

def write_db(data):
    with open(DB_PATH, "w") as f:
        json.dump(data, f, indent=2)

@app.get("/")
def read_root():
    return {"message": "API de Gestión de Condominios funcionando", "version": "1.0.0"}

@app.get("/api/residentes")
def get_residentes():
    db = read_db()
    return db.get("residentes", [])

@app.get("/api/apartamentos")
def get_apartamentos():
    db = read_db()
    return db.get("apartamentos", [])

@app.get("/api/cuotas")
def get_cuotas():
    db = read_db()
    return db.get("cuotas", [])

@app.get("/api/quejas")
def get_quejas():
    db = read_db()
    return db.get("quejas", [])

@app.post("/api/residentes")
def add_residente(nombre: str, apartamento: str, telefono: str, email: str):
    db = read_db()
    nuevo_residente = {"id": len(db["residentes"]) + 1, "nombre": nombre, "apartamento": apartamento, "telefono": telefono, "email": email}
    db["residentes"].append(nuevo_residente)
    write_db(db)
    return {"status": "success", "residente": nuevo_residente}

@app.post("/api/cuotas")
def add_cuota(apartamento: str, monto: float, mes: str, pagado: bool = False):
    db = read_db()
    nueva_cuota = {"id": len(db["cuotas"]) + 1, "apartamento": apartamento, "monto": monto, "mes": mes, "pagado": pagado}
    db["cuotas"].append(nueva_cuota)
    write_db(db)
    return {"status": "success", "cuota": nueva_cuota}

@app.post("/api/quejas")
def add_queja(apartamento: str, tipo: str, descripcion: str, estado: str = "Pendiente"):
    db = read_db()
    nueva_queja = {"id": len(db["quejas"]) + 1, "apartamento": apartamento, "tipo": tipo, "descripcion": descripcion, "estado": estado, "fecha": str(datetime.now())}
    db["quejas"].append(nueva_queja)
    write_db(db)
    return {"status": "success", "queja": nueva_queja}