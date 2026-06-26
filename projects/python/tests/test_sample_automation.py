from sample_automation import normalize_record


def test_normalize_record_trims_and_lowercases_email():
    record = {"name": "  Ada  ", "email": "ADA@Example.COM "}
    result = normalize_record(record)
    assert result == {"name": "Ada", "email": "ada@example.com"}
