package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type ActivityRepository struct {
	db *sqlx.DB
}

func NewActivityRepository(db *sqlx.DB) *ActivityRepository {
	return &ActivityRepository{db: db}
}

func (r *ActivityRepository) Create(activity *models.UserActivity) error {
	_, err := r.db.NamedExec(`
		INSERT INTO user_activity (id, user_id, action, metadata, created_at)
		VALUES (:id, :user_id, :action, :metadata, now())
	`, activity)
	return err
}

func (r *ActivityRepository) GetRecentByUserID(userID string, limit int) ([]models.UserActivity, error) {
	var activities []models.UserActivity
	err := r.db.Select(&activities, `
		SELECT *
		FROM user_activity
		WHERE user_id = $1
		ORDER BY created_at DESC
		LIMIT $2
	`, userID, limit)
	return activities, err
}
