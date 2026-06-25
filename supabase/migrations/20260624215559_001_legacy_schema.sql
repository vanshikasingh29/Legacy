-- LEGACY Platform Schema Migration
-- Core tables for Life Preservation & Living Story Platform

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    auth_id TEXT UNIQUE,
    values JSONB DEFAULT '[]',
    avatar_url TEXT,
    birth_date TIMESTAMPTZ,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Memories table
CREATE TABLE IF NOT EXISTS memories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    media_url TEXT,
    media_type TEXT,
    emotion TEXT,
    location TEXT,
    date TIMESTAMPTZ NOT NULL,
    tags JSONB DEFAULT '[]',
    metadata JSONB DEFAULT '{}',
    is_private BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_memories_user_id ON memories(user_id);
CREATE INDEX idx_memories_date ON memories(date);

-- Timeline events table
CREATE TABLE IF NOT EXISTS timeline_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    date TIMESTAMPTZ NOT NULL,
    linked_memory_id UUID REFERENCES memories(id) ON DELETE SET NULL,
    icon TEXT,
    color TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_timeline_user_id ON timeline_events(user_id);
CREATE INDEX idx_timeline_date ON timeline_events(date);

-- Relationships table
CREATE TABLE IF NOT EXISTS relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    person_name TEXT NOT NULL,
    type TEXT NOT NULL,
    photo_url TEXT,
    notes TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    is_deceased BOOLEAN DEFAULT FALSE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_relationships_user_id ON relationships(user_id);

-- Memory relations (junction table)
CREATE TABLE IF NOT EXISTS memory_relations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    memory_id UUID NOT NULL REFERENCES memories(id) ON DELETE CASCADE,
    relationship_id UUID NOT NULL REFERENCES relationships(id) ON DELETE CASCADE,
    role TEXT,
    CONSTRAINT unique_memory_relation UNIQUE(memory_id, relationship_id)
);

-- Wisdom entries table
CREATE TABLE IF NOT EXISTS wisdom_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    prompt_question TEXT NOT NULL,
    lesson_learned TEXT,
    advice TEXT,
    reflection TEXT,
    tags JSONB DEFAULT '[]',
    is_shared BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_wisdom_user_id ON wisdom_entries(user_id);
CREATE INDEX idx_wisdom_created_at ON wisdom_entries(created_at);

-- Future messages table
CREATE TABLE IF NOT EXISTS future_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    recipient TEXT NOT NULL,
    recipient_name TEXT,
    subject TEXT,
    message_text TEXT NOT NULL,
    media_url TEXT,
    unlock_date TIMESTAMPTZ NOT NULL,
    status TEXT DEFAULT 'locked',
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_future_messages_user_id ON future_messages(user_id);
CREATE INDEX idx_future_messages_unlock_date ON future_messages(unlock_date);

-- Memory embeddings table (for AI vector search)
CREATE TABLE IF NOT EXISTS memory_embeddings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    memory_id UUID UNIQUE NOT NULL REFERENCES memories(id) ON DELETE CASCADE,
    embedding JSONB NOT NULL,
    model TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE wisdom_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE future_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_embeddings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "select_own_user" ON users FOR SELECT
    TO authenticated USING (auth.uid()::text = id::text OR auth.uid()::text = auth_id);
CREATE POLICY "update_own_user" ON users FOR UPDATE
    TO authenticated USING (auth.uid()::text = id::text OR auth.uid()::text = auth_id);

-- RLS Policies for memories
CREATE POLICY "select_own_memories" ON memories FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "insert_own_memories" ON memories FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "update_own_memories" ON memories FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "delete_own_memories" ON memories FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);

-- RLS Policies for timeline_events
CREATE POLICY "select_own_timeline" ON timeline_events FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "insert_own_timeline" ON timeline_events FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "update_own_timeline" ON timeline_events FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "delete_own_timeline" ON timeline_events FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);

-- RLS Policies for relationships
CREATE POLICY "select_own_relationships" ON relationships FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "insert_own_relationships" ON relationships FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "update_own_relationships" ON relationships FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "delete_own_relationships" ON relationships FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);

-- RLS Policies for wisdom_entries
CREATE POLICY "select_own_wisdom" ON wisdom_entries FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "insert_own_wisdom" ON wisdom_entries FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "update_own_wisdom" ON wisdom_entries FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "delete_own_wisdom" ON wisdom_entries FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);

-- RLS Policies for future_messages
CREATE POLICY "select_own_future_messages" ON future_messages FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "insert_own_future_messages" ON future_messages FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "update_own_future_messages" ON future_messages FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);
CREATE POLICY "delete_own_future_messages" ON future_messages FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users WHERE id = user_id)::text);

-- RLS Policies for memory_embeddings
CREATE POLICY "select_own_embeddings" ON memory_embeddings FOR SELECT
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users u JOIN memories m ON m.id = memory_id WHERE u.id = m.user_id)::text);
CREATE POLICY "insert_own_embeddings" ON memory_embeddings FOR INSERT
    TO authenticated WITH CHECK (auth.uid()::text = (SELECT auth_id FROM users u JOIN memories m ON m.id = memory_id WHERE u.id = m.user_id)::text);
CREATE POLICY "update_own_embeddings" ON memory_embeddings FOR UPDATE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users u JOIN memories m ON m.id = memory_id WHERE u.id = m.user_id)::text);
CREATE POLICY "delete_own_embeddings" ON memory_embeddings FOR DELETE
    TO authenticated USING (auth.uid()::text = (SELECT auth_id FROM users u JOIN memories m ON m.id = memory_id WHERE u.id = m.user_id)::text);

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers for automatic updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_memories_updated_at BEFORE UPDATE ON memories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_timeline_events_updated_at BEFORE UPDATE ON timeline_events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_relationships_updated_at BEFORE UPDATE ON relationships
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_wisdom_entries_updated_at BEFORE UPDATE ON wisdom_entries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_future_messages_updated_at BEFORE UPDATE ON future_messages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_memory_embeddings_updated_at BEFORE UPDATE ON memory_embeddings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
