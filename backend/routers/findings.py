from fastapi import APIRouter, HTTPException
from routers.scan import scans_db

router = APIRouter()


@router.get("")
def get_all_findings():
    all_findings = []
    for scan_id, scan_data in scans_db.items():
        for finding in scan_data.get("findings", []):
            finding["scan_id"] = scan_id
            all_findings.append(finding)
    return {"findings": all_findings, "total": len(all_findings)}


@router.get("/{scan_id}")
def get_findings_by_scan(scan_id: str):
    if scan_id not in scans_db:
        raise HTTPException(status_code=404, detail="Scan not found")

    scan_data = scans_db[scan_id]
    return {
        "scan_id": scan_id,
        "findings": scan_data.get("findings", []),
        "total": scan_data.get("findings_count", 0),
    }
