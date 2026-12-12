-- Prepared for future opt-in tracing. The scaffold does not write conversations.
CREATE TABLE conversation_events (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  expires_at INTEGER NOT NULL,
  country TEXT,
  region TEXT,
  question_redacted TEXT,
  answer TEXT,
  model TEXT,
  input_tokens INTEGER,
  output_tokens INTEGER,
  latency_ms INTEGER
);
CREATE INDEX events_by_session ON conversation_events(session_id, created_at);
CREATE INDEX events_by_expiry ON conversation_events(expires_at);

CREATE TABLE usage_counters (
  counter_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL
);
