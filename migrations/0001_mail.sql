CREATE TABLE messages (
  id TEXT PRIMARY KEY,
  sender_name TEXT NOT NULL CHECK (length(sender_name) BETWEEN 1 AND 100),
  sender_email TEXT NOT NULL CHECK (length(sender_email) BETWEEN 3 AND 254),
  inbox TEXT NOT NULL CHECK (inbox IN ('mail', 'support')),
  subject TEXT NOT NULL CHECK (length(subject) BETWEEN 1 AND 200),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 10000),
  ip_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'open', 'resolved', 'archived')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT
);

CREATE INDEX messages_inbox_created_idx ON messages (inbox, created_at DESC, id DESC);
CREATE INDEX messages_rate_limit_idx ON messages (ip_hash, created_at DESC);
