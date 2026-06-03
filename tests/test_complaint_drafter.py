from complaint_drafter import suggest_department


def test_suggest_department_matches_known_issue_keyword():
    assert suggest_department("Large pothole near the bus stop") == "GHMC — Roads & Buildings"


def test_suggest_department_is_case_insensitive():
    assert (
        suggest_department("Street Light has been broken for a week")
        == "GHMC — Street Lighting Division"
    )


def test_suggest_department_returns_default_for_unknown_issue():
    assert (
        suggest_department("Residents need help with a new community notice")
        == "Concerned Government Authority / District Collector Office"
    )
