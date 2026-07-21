package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type MarketBookingRepository struct {
	db *sqlx.DB
}

func NewMarketBookingRepository(db *sqlx.DB) *MarketBookingRepository {
	return &MarketBookingRepository{db: db}
}

func (r *MarketBookingRepository) Create(booking *models.MarketBooking) error {
	_, err := r.db.NamedExec(`
		INSERT INTO market_bookings (id, event_id, user_id, role, status, created_at)
		VALUES (:id, :event_id, :user_id, :role, :status, now())
	`, booking)
	return err
}

func (r *MarketBookingRepository) CountByUserID(userID string) (int, error) {
	var count int
	err := r.db.Get(&count, `SELECT COUNT(*) FROM market_bookings WHERE user_id = $1`, userID)
	return count, err
}

func (r *MarketBookingRepository) ListByUserID(userID string) ([]models.MarketBooking, error) {
	var bookings []models.MarketBooking
	err := r.db.Select(&bookings, `
		SELECT mb.*, me.id "event.id", me.title "event.title", me.description "event.description", me.event_date "event.event_date", me.location "event.location", me.created_at "event.created_at"
		FROM market_bookings mb
		JOIN market_events me ON mb.event_id = me.id
		WHERE mb.user_id = $1
		ORDER BY mb.created_at DESC
	`, userID)
	return bookings, err
}

func (r *MarketBookingRepository) ListAllWithEvents() ([]models.MarketBooking, error) {
	var bookings []models.MarketBooking
	err := r.db.Select(&bookings, `
		SELECT mb.*, me.id "event.id", me.title "event.title", me.description "event.description", me.event_date "event.event_date", me.location "event.location", me.created_at "event.created_at"
		FROM market_bookings mb
		JOIN market_events me ON mb.event_id = me.id
		ORDER BY mb.created_at DESC
	`)
	return bookings, err
}
