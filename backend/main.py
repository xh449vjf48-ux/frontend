from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from routers import auth, scan, findings, removal

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="GhostMe API", version="1.0.0")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(scan.router, prefix="/scan", tags=["scan"])
app.include_router(findings.router, prefix="/findings", tags=["findings"])
app.include_router(removal.router, prefix="/removal-request", tags=["removal"])


@app.get("/")
def root():
    return {"message": "GhostMe API is running"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
