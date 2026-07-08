package services

import (
	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
)

type OrderService struct {
	orders   *repository.OrderRepository
	activity *ActivityService
}

func NewOrderService(db *sqlx.DB, activity *ActivityService) *OrderService {
	return &OrderService{orders: repository.NewOrderRepository(db), activity: activity}
}

func (s *OrderService) Create(order *models.Order) error {
	order.ID = uuid.NewString()
	order.Status = "pending"
	if err := s.orders.Create(order); err != nil {
		return err
	}
	_ = s.activity.Log(order.BuyerID, "order_created", map[string]any{
		"order_id":   order.ID,
		"listing_id": order.ListingID,
		"seller_id":  order.SellerID,
		"price":      order.Price,
	})
	return nil
}

func (s *OrderService) ListByBuyer(buyerID string) ([]models.Order, error) {
	return s.orders.GetByBuyerID(buyerID)
}

func (s *OrderService) CountByBuyer(buyerID string) (int, error) {
	return s.orders.CountByBuyerID(buyerID)
}
