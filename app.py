from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import damped_oscillator

app = FastAPI()

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For academic demo; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ModelInput(BaseModel):
    mass: float
    damping: float
    spring_constant: float
    x0: float
    v0: float
    t_max: float
    dt: float

@app.post("/run-model")
def run_model(data: ModelInput):
    result = damped_oscillator(
        data.mass,
        data.damping,
        data.spring_constant,
        data.x0,
        data.v0,
        data.t_max,
        data.dt
    )
    return result
