from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import uuid

router = APIRouter()

# In-memory removal requests (replace with database in production)
removal_requests_db: dict = {}


class RemovalRequest(BaseModel):
    scan_id: str
    finding_ids: List[str]


class RemovalResponse(BaseModel):
    request_id: str
    status: str
    message: str


@router.post("", response_model=RemovalResponse)
def create_removal_request(request: RemovalRequest):
    request_id = str(uuid.uuid4())

    removal_requests_db[request_id] = {
        "request_id": request_id,
        "scan_id": request.scan_id,
        "finding_ids": request.finding_ids,
        "status": "pending",
        "created_at": "2024-01-01T00:00:00Z",  # Would use datetime in production
    }

    return RemovalResponse(
        request_id=request_id,
        status="pending",
        message=f"Removal request created for {len(request.finding_ids)} findings. We will process your request within 24-48 hours.",
    )


@router.get("/{request_id}")
def get_removal_status(request_id: str):
    if request_id not in removal_requests_db:
        raise HTTPException(status_code=404, detail="Removal request not found")
    return removal_requests_db[request_id]


@router.get("")
def get_all_removal_requests():
    return {"requests": list(removal_requests_db.values()), "total": len(removal_requests_db)}
