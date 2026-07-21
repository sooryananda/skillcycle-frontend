package services

import (
	"encoding/json"
	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
)

type ActivityService struct {
	repo *repository.ActivityRepository
}

func NewActivityService(db *sqlx.DB) *ActivityService {
	return &ActivityService{repo: repository.NewActivityRepository(db)}
}

func (s *ActivityService) Log(userID, action string, metadata interface{}) error {
	payload, err := json.Marshal(metadata)
	if err != nil {
		return err
	}

	activity := &models.UserActivity{
		ID:       uuid.NewString(),
		UserID:   userID,
		Action:   action,
		Metadata: payload,
	}

	return s.repo.Create(activity)
}

func (s *ActivityService) Recent(userID string, limit int) ([]models.UserActivity, error) {
	return s.repo.GetRecentByUserID(userID, limit)
}
