package services

import (
	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
)

type ListingService struct {
	listings *repository.ListingRepository
	activity *ActivityService
}

func NewListingService(db *sqlx.DB, activity *ActivityService) *ListingService {
	return &ListingService{listings: repository.NewListingRepository(db), activity: activity}
}

func (s *ListingService) Create(listing *models.Listing) error {
	listing.ID = uuid.NewString()
	if err := s.listings.Create(listing); err != nil {
		return err
	}
	_ = s.activity.Log(listing.UserID, "listing_created", map[string]any{
		"listing_id": listing.ID,
		"title":      listing.Title,
		"price":      listing.Price,
		"category":   listing.Category,
	})
	return nil
}

func (s *ListingService) ListAll() ([]models.Listing, error) {
	return s.listings.GetAll()
}

func (s *ListingService) GetByID(id string) (*models.Listing, error) {
	return s.listings.GetByID(id)
}

func (s *ListingService) ListByUser(userID string) ([]models.Listing, error) {
	return s.listings.GetByUserID(userID)
}

func (s *ListingService) Delete(id string) error {
	return s.listings.Delete(id)
}
