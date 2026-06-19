CREATE TABLE IF NOT EXISTS workbooks (
  id TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  name TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (owner_id, id)
);

CREATE INDEX IF NOT EXISTS idx_workbooks_owner_updated
  ON workbooks (owner_id, updated_at DESC);
