"""Sample client automation — replace with real work. Demonstrates the test pattern."""


def normalize_record(record: dict) -> dict:
    """Trim whitespace on all fields; lowercase the email."""
    out = {k: (v.strip() if isinstance(v, str) else v) for k, v in record.items()}
    if "email" in out and isinstance(out["email"], str):
        out["email"] = out["email"].lower()
    return out


if __name__ == "__main__":
    print(normalize_record({"name": "  Ada  ", "email": "ADA@Example.COM "}))
