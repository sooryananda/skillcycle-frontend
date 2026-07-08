package services

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
)

type DashboardService struct {
	listings  *repository.ListingRepository
	orders    *repository.OrderRepository
	bookings  *repository.MarketBookingRepository
	activities *ActivityService
}

func NewDashboardService(db *sqlx.DB, activities *ActivityService) *DashboardService {
	return &DashboardService{
		listings:   repository.NewListingRepository(db),
		orders:     repository.NewOrderRepository(db),
		bookings:   repository.NewMarketBookingRepository(db),
		activities: activities,
	}
}

func (s *DashboardService) GetOverview(userID string) (*models.DashboardOverview, []models.UserActivity, error) {
	all, err := s.listings.GetAll()
	if err != nil {
		return nil, nil, err
	}

	my, err := s.listings.GetByUserID(userID)
	if err != nil {
		return nil, nil, err
	}

	ordersCount, err := s.orders.CountByBuyerID(userID)
	if err != nil {
		return nil, nil, err
	}

	slotsCount, err := s.bookings.CountByUserID(userID)
	if err != nil {
		return nil, nil, err
	}

	recentActivities, err := s.activities.Recent(userID, 5)
	if err != nil {
		return nil, nil, err
	}

	walletBalance, err := s.orders.GetSellerEarnings(userID)
	if err != nil {
		walletBalance = 0
	}

	trustScore := 0.0
	trustScoreSub := "No ratings yet"
	if len(my) > 0 || ordersCount > 0 {
		trustScore = 5.0
		trustScoreSub = "Excellent rating"
	}

	overview := &models.DashboardOverview{
		TotalListings: len(all),
		MyListings:    len(my),
		MyOrders:      ordersCount,
		ActiveSlots:   slotsCount,
		WalletBalance: walletBalance,
		TrustScore:    trustScore,
		TrustScoreSub: trustScoreSub,
	}

	return overview, recentActivities, nil
}
