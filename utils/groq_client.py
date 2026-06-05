import os
import tomllib
from pathlib import Path


def get_groq_api_key():
    """Load Groq key from env first, then .streamlit/secrets.toml."""
    api_key = os.environ.get("GROQ_API_KEY")
    if api_key:
        return api_key

    secrets_path = Path(__file__).resolve().parents[1] / ".streamlit" / "secrets.toml"
    if secrets_path.exists():
        with secrets_path.open("rb") as secrets_file:
            secrets = tomllib.load(secrets_file)
        return secrets.get("GROQ_API_KEY")

    return None


def get_groq_client():
    """Return an initialized Groq client using the configured API key.

    Raises RuntimeError if the key is missing.
    """
    api_key = get_groq_api_key()
    if not api_key:
        raise RuntimeError(
            "GROQ_API_KEY is missing. Set it in the environment or .streamlit/secrets.toml"
        )

    # Import here to avoid importing Groq at module import time in environments
    # where it's not needed (tests can mock this module).
    from groq import Groq

    return Groq(api_key=api_key)
