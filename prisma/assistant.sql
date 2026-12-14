-- Optional SB.AI index. Apply only to a PostgreSQL database with pgvector available.
CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE IF NOT EXISTS sb_passages (
  id text PRIMARY KEY,
  revision text NOT NULL,
  embedding vector(512) NOT NULL
);
