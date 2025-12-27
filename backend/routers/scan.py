from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime, timedelta
import random
import uuid

from mock_data import (
    DATA_BROKERS,
    DATA_TYPE_INFO,
    DEMO_SCENARIOS,
    get_broker_by_name,
    calculate_finding_risk,
    format_data_exposed,
)

router = APIRouter()

# In-memory scan results (replace with database in production)
scans_db: dict = {}


class ScanRequest(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None


class ScanResult(BaseModel):
    scan_id: str
    status: str
    findings_count: int
    risk_level: str


def generate_demo_findings(email: str) -> tuple[list, str]:
    """Generate findings for predefined demo emails."""
    scenario = DEMO_SCENARIOS.get(email)
    if not scenario:
        return None, None

    findings = []
    for finding_data in scenario["findings"]:
        broker = get_broker_by_name(finding_data["broker"])
        if not broker:
            continue

        # Generate a realistic "found date" within the last 6 months
        days_ago = random.randint(7, 180)
        found_date = (datetime.now() - timedelta(days=days_ago)).strftime("%Y-%m-%d")

        findings.append({
            "id": str(uuid.uuid4()),
            "source": broker["name"],
            "source_url": f"https://{broker['url']}/search?q={email.split('@')[0]}",
            "data_exposed": format_data_exposed(finding_data["data_exposed"]),
            "data_types": finding_data["data_exposed"],
            "risk": calculate_finding_risk(finding_data["data_exposed"]),
            "found_date": found_date,
            "removal_difficulty": broker["removal_difficulty"],
            "removal_time_estimate": "24-48 hours" if broker["removal_difficulty"] == "easy" else "1-2 weeks" if broker["removal_difficulty"] == "medium" else "2-4 weeks",
        })

    return findings, scenario.get("full_name")


def generate_random_findings(email: str, count: int = None) -> list:
    """Generate realistic random findings for any email."""
    if count is None:
        count = random.randint(3, 10)

    # Select random brokers
    selected_brokers = random.sample(DATA_BROKERS, min(count, len(DATA_BROKERS)))

    findings = []
    for broker in selected_brokers:
        # Randomly select some data types from what this broker collects
        num_exposed = random.randint(2, min(4, len(broker["data_types"])))
        data_exposed = random.sample(broker["data_types"], num_exposed)

        # Generate a realistic "found date" within the last 6 months
        days_ago = random.randint(7, 180)
        found_date = (datetime.now() - timedelta(days=days_ago)).strftime("%Y-%m-%d")

        findings.append({
            "id": str(uuid.uuid4()),
            "source": broker["name"],
            "source_url": f"https://{broker['url']}/search?q={email.split('@')[0]}",
            "data_exposed": format_data_exposed(data_exposed),
            "data_types": data_exposed,
            "risk": calculate_finding_risk(data_exposed),
            "found_date": found_date,
            "removal_difficulty": broker["removal_difficulty"],
            "removal_time_estimate": "24-48 hours" if broker["removal_difficulty"] == "easy" else "1-2 weeks" if broker["removal_difficulty"] == "medium" else "2-4 weeks",
        })

    return findings


def calculate_overall_risk(findings: list) -> str:
    """Calculate overall risk level based on all findings."""
    if not findings:
        return "low"

    risk_scores = {"high": 3, "medium": 2, "low": 1}
    total = sum(risk_scores.get(f.get("risk", "low"), 1) for f in findings)
    avg = total / len(findings)

    # Also consider the number of findings
    if len(findings) >= 10 or avg >= 2.5:
        return "high"
    elif len(findings) >= 5 or avg >= 1.8:
        return "medium"
    return "low"


@router.post("", response_model=ScanResult)
def create_scan(request: ScanRequest):
    scan_id = str(uuid.uuid4())
    email = request.email.lower()

    # Check if this is a demo email
    findings, demo_name = generate_demo_findings(email)

    if findings is None:
        # Generate random realistic findings for non-demo emails
        findings = generate_random_findings(email)

    full_name = request.full_name or demo_name

    risk_level = calculate_overall_risk(findings)

    scans_db[scan_id] = {
        "scan_id": scan_id,
        "email": request.email,
        "full_name": full_name,
        "status": "completed",
        "findings_count": len(findings),
        "risk_level": risk_level,
        "findings": findings,
        "scanned_at": datetime.now().isoformat(),
    }

    return ScanResult(
        scan_id=scan_id,
        status="completed",
        findings_count=len(findings),
        risk_level=risk_level,
    )


@router.get("/{scan_id}")
def get_scan(scan_id: str):
    if scan_id not in scans_db:
        raise HTTPException(status_code=404, detail="Scan not found")
    return scans_db[scan_id]
