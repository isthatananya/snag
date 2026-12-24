PY ?= python
.PHONY: setup demo test check data graphs atlas eval site lift mcp mcp-raw install-claude paths rules report

setup:            ## install Python deps (Relate CLI: curl -sSfL https://relatedb.ai/install.sh | bash)
	$(PY) -m pip install -r requirements-dev.txt
demo:             ## fresh clone, no keys, no downloads: counts, metrics, a live check, the site
	$(PY) -m checkagent.demo
test:
	$(PY) -m pytest -q
check:            ## make check ACTIONS="search view edit run_tests!"
	$(PY) -m checkagent check --actions "$(ACTIONS)"
mcp:              ## Snag MCP server (check_me, wrong_turn, explain) on stdio, read-only
	$(PY) -m checkagent mcp
mcp-raw:          ## zero-code route: raw read_cypher over the atlas, read-only
	relate serve --mcp stdio --database data/atlas.rl --read-only
install-claude:   ## register the MCP server with Claude Code + copy the skill
	$(PY) -m checkagent install claude-code
paths:            ## data/paths.parquet (per-run step sequences) from raw/data
	$(PY) scripts/build_paths.py
rules:            ## evidence gate for rules/: results/rules.json + rules/RESULTS.md
	$(PY) -m checkagent rules eval
report:           ## make report LOGS=path/to/logs
	$(PY) -m checkagent report $(LOGS)
data:             ## parse raw/data/*.parquet (download first, see README)
	$(PY) -m checkagent.ingest
graphs:           ## one Relate store per task: data/tasks/*.rl
	$(PY) -m checkagent.build_task_graphs
atlas:            ## data/atlas.rl from the train tasks
	$(PY) -m checkagent.build_atlas
eval:             ## results/metrics.json, early_stop.json, headlines.json
	$(PY) -m checkagent.evaluate
site:             ## site/data/*.json from the .rl stores
	$(PY) scripts/export_viewer.py
lift:             ## lift experiment with Claude Code (needs claude CLI); appends runs to the atlas
	$(PY) bench/run_lift.py --validate && $(PY) bench/run_lift.py --seeds 1 --jobs 2
