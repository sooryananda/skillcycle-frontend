package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type MarketEventRepository struct {
	db *sqlx.DB
}

func NewMarketEventRepository(db *sqlx.DB) *MarketEventRepository {
	return &MarketEventRepository{db: db}
}

func (r *MarketEventRepository) FindByDateLocation(eventDate, location string) (*models.MarketEvent, error) {
	var event models.MarketEvent
	err := r.db.Get(&event, `
		SELECT *
		FROM market_events
		WHERE event_date = $1 AND location = $2
		LIMIT 1
	`, eventDate, location)
	if err != nil {
		return nil, err
	}
	return &event, nil
}

func (r *MarketEventRepository) Create(event *models.MarketEvent) error {
	_, err := r.db.NamedExec(`
		INSERT INTO market_events (id, title, description, event_date, location, created_at)
		VALUES (:id, :title, :description, :event_date, :location, now())
	`, event)
	return err
}
