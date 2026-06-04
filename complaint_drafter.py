"""
CivicSense AI — Complaint Drafting Utility
Generates formal complaint letters for civic issues using the LLM.
"""

from langchain_community.llms import Ollama
from langchain_core.prompts import PromptTemplate

LLM_MODEL = "mistral"

COMPLAINT_PROMPT = PromptTemplate(
    input_variables=["issue", "location", "duration", "applicant_name", "department"],
    template="""You are a civic complaint drafting assistant.
Draft a formal complaint letter in professional English for the following issue.
The letter should be addressed to the relevant officer, clearly state the problem,
request specific action, and include a deadline expectation.

Issue: {issue}
Location: {location}
Duration (how long the issue has persisted): {duration}
Applicant Name: {applicant_name}
Department / Authority: {department}

Write ONLY the letter. Start with "To," and end with "Yours sincerely,\\n{applicant_name}".
""",
)


def draft_complaint(
    issue: str,
    location: str,
    duration: str,
    applicant_name: str,
    department: str,
) -> str:
    """Generate a formal civic complaint letter."""
    llm = Ollama(model=LLM_MODEL, temperature=0.3)
    chain = COMPLAINT_PROMPT | llm
    letter = chain.invoke(
        {
            "issue": issue,
            "location": location,
            "duration": duration,
            "applicant_name": applicant_name,
            "department": department,
        }
    )
    return letter


# Department auto-routing based on keywords
DEPARTMENT_MAP = {
    "road": "GHMC — Roads & Buildings",
    "pothole": "GHMC — Roads & Buildings",
    "water": "HMWSSB — Hyderabad Metro Water Supply",
    "drainage": "HMWSSB — Drainage Division",
    "electricity": "TSSPDCL / TSNPDCL — Electricity Department",
    "garbage": "GHMC — Solid Waste Management",
    "street light": "GHMC — Street Lighting Division",
    "noise": "GHMC — Environment & Pollution Control",
    "encroachment": "GHMC — Town Planning",
    "building": "GHMC — Town Planning",
    "park": "GHMC — Parks & Playgrounds",
    "school": "TSMS — Telangana Social Welfare",
    "hospital": "TIMS / DGHS — Health Department",
    "police": "Hyderabad City Police",
}


def suggest_department(issue_text: str) -> str:
    """Auto-suggest the relevant department based on issue keywords."""
    lower = issue_text.lower()
    for keyword, dept in DEPARTMENT_MAP.items():
        if keyword in lower:
            return dept
    return "Concerned Government Authority / District Collector Office"


if __name__ == "__main__":
    issue = "Broken road with deep potholes causing accidents"
    dept = suggest_department(issue)
    print(f"Suggested dept: {dept}\n")
    letter = draft_complaint(
        issue=issue,
        location="Madhapur, Hyderabad — Road No. 12",
        duration="3 months",
        applicant_name="Ramesh Kumar",
        department=dept,
    )
    print(letter)
