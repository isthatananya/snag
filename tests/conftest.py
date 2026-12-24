import pytest


@pytest.fixture(scope="session")
def lights_table(tmp_path_factory):
    return tmp_path_factory.mktemp("snag") / "lights.json"


@pytest.fixture(autouse=True)
def _keep_out_of_home(lights_table, tmp_path, monkeypatch):
    """The hook keeps its table in ~/.snag; tests share one of their own."""
    monkeypatch.setattr("checkagent.lights.TABLE", lights_table)
    monkeypatch.setenv("SNAG_LOG", str(tmp_path / "warnings.jsonl"))
