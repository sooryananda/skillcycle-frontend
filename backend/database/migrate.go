package database

import (
	"fmt"

	"github.com/jmoiron/sqlx"
)

func Migrate(db *sqlx.DB) error {
	queries := []string{
		`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
		`CREATE TABLE IF NOT EXISTS users (
			id UUID PRIMARY KEY,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			phone TEXT NOT NULL,
			role TEXT NOT NULL,
			secondary_role TEXT,
			password_hash TEXT NOT NULL,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS listings (
			id UUID PRIMARY KEY,
			title TEXT NOT NULL,
			description TEXT NOT NULL,
			price NUMERIC NOT NULL DEFAULT 0,
			category TEXT NOT NULL,
			condition TEXT NOT NULL,
			location TEXT NOT NULL,
			image_url TEXT,
			market_date DATE,
			verification_method TEXT NOT NULL DEFAULT 'online',
			meetup_address TEXT,
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			skill_type TEXT,
			is_custom_order BOOLEAN NOT NULL DEFAULT FALSE,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS orders (
			id UUID PRIMARY KEY,
			buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			seller_id UUID,
			listing_id UUID REFERENCES listings(id) ON DELETE SET NULL,
			price NUMERIC NOT NULL DEFAULT 0,
			status TEXT NOT NULL DEFAULT 'pending',
			meeting_method TEXT,
			requested_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS market_events (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			title TEXT NOT NULL,
			description TEXT,
			event_date DATE,
			location TEXT,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS market_bookings (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			event_id UUID NOT NULL REFERENCES market_events(id) ON DELETE CASCADE,
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			role TEXT NOT NULL,
			status TEXT NOT NULL DEFAULT 'pending',
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS skills (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			title TEXT NOT NULL,
			description TEXT,
			price NUMERIC NOT NULL DEFAULT 0,
			location TEXT,
			market_date DATE,
			is_custom_order BOOLEAN NOT NULL DEFAULT FALSE,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS repair_services (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			title TEXT NOT NULL,
			description TEXT,
			price_range_min NUMERIC,
			price_range_max NUMERIC,
			location TEXT,
			market_date DATE,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS personality_questions (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			question TEXT NOT NULL,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS personality_results (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			question_id UUID REFERENCES personality_questions(id),
			answer TEXT,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS recommendations (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			type TEXT NOT NULL,
			payload JSONB,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS search_history (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			query TEXT NOT NULL,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
		`CREATE TABLE IF NOT EXISTS user_activity (
			id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
			user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			action TEXT NOT NULL,
			metadata JSONB,
			created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
		);`,
	}

	for _, q := range queries {
		if _, err := db.Exec(q); err != nil {
			return fmt.Errorf("migration failed: %w", err)
		}
	}

	return nil
}
