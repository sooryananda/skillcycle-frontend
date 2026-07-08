package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type ListingRepository struct {
	db *sqlx.DB
}

func NewListingRepository(db *sqlx.DB) *ListingRepository {
	return &ListingRepository{db: db}
}

func (r *ListingRepository) Create(listing *models.Listing) error {
	_, err := r.db.NamedExec(`
		INSERT INTO listings (id, title, description, price, category, condition, location, image_url, market_date, verification_method, meetup_address, user_id, skill_type, is_custom_order, created_at)
		VALUES (:id, :title, :description, :price, :category, :condition, :location, :image_url, :market_date, :verification_method, :meetup_address, :user_id, :skill_type, :is_custom_order, now())
	`, listing)
	return err
}

func (r *ListingRepository) GetAll() ([]models.Listing, error) {
	var listings []models.Listing
	err := r.db.Select(&listings, `
		SELECT l.*, u.id "user.id", u.name "user.name", u.email "user.email", u.phone "user.phone", u.role "user.role"
		FROM listings l
		LEFT JOIN users u ON l.user_id = u.id
		ORDER BY l.created_at DESC
	`)
	return listings, err
}

func (r *ListingRepository) GetByID(id string) (*models.Listing, error) {
	var listing models.Listing
	err := r.db.Get(&listing, `
		SELECT l.*, u.id "user.id", u.name "user.name", u.email "user.email", u.phone "user.phone", u.role "user.role"
		FROM listings l
		LEFT JOIN users u ON l.user_id = u.id
		WHERE l.id = $1
	`, id)
	if err != nil {
		return nil, err
	}
	return &listing, nil
}

func (r *ListingRepository) GetByUserID(userID string) ([]models.Listing, error) {
	var listings []models.Listing
	err := r.db.Select(&listings, `
		SELECT l.*, u.id "user.id", u.name "user.name", u.email "user.email", u.phone "user.phone", u.role "user.role"
		FROM listings l
		LEFT JOIN users u ON l.user_id = u.id
		WHERE l.user_id = $1
		ORDER BY l.created_at DESC
	`, userID)
	return listings, err
}

func (r *ListingRepository) Delete(id string) error {
	_, err := r.db.Exec("DELETE FROM listings WHERE id = $1", id)
	return err
}
