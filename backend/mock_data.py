"""
Realistic mock data for GhostMe scan results.
Contains real data broker names and realistic exposure scenarios.
"""

# Real data broker and people search sites
DATA_BROKERS = [
    {
        "name": "Spokeo",
        "url": "spokeo.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "email", "relatives", "social_media"]
    },
    {
        "name": "BeenVerified",
        "url": "beenverified.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "email", "criminal_records", "assets"]
    },
    {
        "name": "Whitepages",
        "url": "whitepages.com",
        "removal_difficulty": "easy",
        "data_types": ["name", "address", "phone", "relatives"]
    },
    {
        "name": "PeopleFinder",
        "url": "peoplefinder.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "email", "employment"]
    },
    {
        "name": "Intelius",
        "url": "intelius.com",
        "removal_difficulty": "hard",
        "data_types": ["name", "address", "phone", "email", "criminal_records", "education"]
    },
    {
        "name": "TruePeopleSearch",
        "url": "truepeoplesearch.com",
        "removal_difficulty": "easy",
        "data_types": ["name", "address", "phone", "relatives"]
    },
    {
        "name": "FastPeopleSearch",
        "url": "fastpeoplesearch.com",
        "removal_difficulty": "easy",
        "data_types": ["name", "address", "phone", "email"]
    },
    {
        "name": "ThatsThem",
        "url": "thatsthem.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "email", "ip_address"]
    },
    {
        "name": "USPhoneBook",
        "url": "usphonebook.com",
        "removal_difficulty": "easy",
        "data_types": ["name", "address", "phone"]
    },
    {
        "name": "Radaris",
        "url": "radaris.com",
        "removal_difficulty": "hard",
        "data_types": ["name", "address", "phone", "email", "social_media", "court_records"]
    },
    {
        "name": "MyLife",
        "url": "mylife.com",
        "removal_difficulty": "hard",
        "data_types": ["name", "address", "phone", "reputation_score", "social_media"]
    },
    {
        "name": "PeopleLooker",
        "url": "peoplelooker.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "email", "criminal_records"]
    },
    {
        "name": "Instant Checkmate",
        "url": "instantcheckmate.com",
        "removal_difficulty": "medium",
        "data_types": ["name", "address", "phone", "criminal_records", "relatives"]
    },
    {
        "name": "ZabaSearch",
        "url": "zabasearch.com",
        "removal_difficulty": "easy",
        "data_types": ["name", "address", "phone"]
    },
    {
        "name": "Pipl",
        "url": "pipl.com",
        "removal_difficulty": "hard",
        "data_types": ["name", "email", "social_media", "professional_info"]
    },
]

# Data type display names and risk levels
DATA_TYPE_INFO = {
    "name": {"display": "Full Name", "risk": "low"},
    "address": {"display": "Home Address", "risk": "high"},
    "phone": {"display": "Phone Number", "risk": "medium"},
    "email": {"display": "Email Address", "risk": "medium"},
    "relatives": {"display": "Family Members", "risk": "medium"},
    "social_media": {"display": "Social Media Profiles", "risk": "medium"},
    "criminal_records": {"display": "Criminal Records", "risk": "high"},
    "court_records": {"display": "Court Records", "risk": "high"},
    "assets": {"display": "Property & Assets", "risk": "high"},
    "employment": {"display": "Employment History", "risk": "medium"},
    "education": {"display": "Education History", "risk": "low"},
    "ip_address": {"display": "IP Address", "risk": "medium"},
    "reputation_score": {"display": "Reputation Score", "risk": "medium"},
    "professional_info": {"display": "Professional Info", "risk": "low"},
}

# Predefined demo scenarios - consistent results for demo purposes
DEMO_SCENARIOS = {
    "demo@ghostme.com": {
        "full_name": "John Smith",
        "findings": [
            {"broker": "Spokeo", "data_exposed": ["name", "address", "phone", "relatives"]},
            {"broker": "BeenVerified", "data_exposed": ["name", "address", "phone", "email"]},
            {"broker": "Whitepages", "data_exposed": ["name", "address", "phone"]},
            {"broker": "Radaris", "data_exposed": ["name", "address", "social_media", "court_records"]},
            {"broker": "MyLife", "data_exposed": ["name", "address", "reputation_score"]},
            {"broker": "TruePeopleSearch", "data_exposed": ["name", "address", "phone", "relatives"]},
            {"broker": "Intelius", "data_exposed": ["name", "address", "phone", "criminal_records"]},
            {"broker": "PeopleFinder", "data_exposed": ["name", "address", "email", "employment"]},
            {"broker": "FastPeopleSearch", "data_exposed": ["name", "address", "phone"]},
            {"broker": "ThatsThem", "data_exposed": ["name", "email", "ip_address"]},
            {"broker": "Instant Checkmate", "data_exposed": ["name", "address", "criminal_records"]},
            {"broker": "Pipl", "data_exposed": ["name", "email", "social_media", "professional_info"]},
        ]
    },
    "test@example.com": {
        "full_name": "Jane Doe",
        "findings": [
            {"broker": "Whitepages", "data_exposed": ["name", "address", "phone"]},
            {"broker": "TruePeopleSearch", "data_exposed": ["name", "phone", "relatives"]},
            {"broker": "FastPeopleSearch", "data_exposed": ["name", "address"]},
            {"broker": "ZabaSearch", "data_exposed": ["name", "phone"]},
            {"broker": "USPhoneBook", "data_exposed": ["name", "address", "phone"]},
        ]
    }
}


def get_broker_by_name(name: str) -> dict:
    """Get broker info by name."""
    for broker in DATA_BROKERS:
        if broker["name"] == name:
            return broker
    return None


def calculate_finding_risk(data_exposed: list) -> str:
    """Calculate overall risk based on exposed data types."""
    risk_scores = {"high": 3, "medium": 2, "low": 1}

    if not data_exposed:
        return "low"

    total_score = sum(
        risk_scores.get(DATA_TYPE_INFO.get(dt, {}).get("risk", "low"), 1)
        for dt in data_exposed
    )

    avg_score = total_score / len(data_exposed)

    if avg_score >= 2.5:
        return "high"
    elif avg_score >= 1.5:
        return "medium"
    return "low"


def format_data_exposed(data_types: list) -> list:
    """Convert data type codes to display names."""
    return [
        DATA_TYPE_INFO.get(dt, {}).get("display", dt.replace("_", " ").title())
        for dt in data_types
    ]
