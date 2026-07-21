package services

import (
	"database/sql"
	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
)

type MarketBookingService struct {
	events   *repository.MarketEventRepository
	bookings *repository.MarketBookingRepository
	activity *ActivityService
}

func NewMarketBookingService(db *sqlx.DB, activityService *ActivityService) *MarketBookingService {
	return &MarketBookingService{
		events:    repository.NewMarketEventRepository(db),
		bookings: repository.NewMarketBookingRepository(db),
		activity:  activityService,
	}
}

func (s *MarketBookingService) BookSlot(userID, role, marketDate, location, description string) (*models.MarketBooking, error) {
	event, err := s.events.FindByDateLocation(marketDate, location)
	if err != nil {
		if err == sql.ErrNoRows {
			event = &models.MarketEvent{
				ID:          uuid.NewString(),
				Title:       "Sunday Market",
				Description: description,
				EventDate:   marketDate,
				Location:    location,
			}
			if err := s.events.Create(event); err != nil {
				return nil, err
			}
		} else {
			return nil, err
		}
	}

	booking := &models.MarketBooking{
		ID:      uuid.NewString(),
		EventID: event.ID,
		UserID:  userID,
		Role:    role,
		Status:  "pending",
	}

	if err := s.bookings.Create(booking); err != nil {
		return nil, err
	}

	_ = s.activity.Log(userID, "slot_booked", map[string]any{
		"booking_id": booking.ID,
		"event_id":   event.ID,
		"role":       role,
		"location":   location,
	})

	return booking, nil
}

func (s *MarketBookingService) ListByUser(userID string) ([]models.MarketBooking, error) {
	return s.bookings.ListByUserID(userID)
}

func (s *MarketBookingService) ListAll() ([]models.MarketBooking, error) {
	return s.bookings.ListAllWithEvents()
}
