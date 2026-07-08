package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type OrderRepository struct {
	db *sqlx.DB
}

func NewOrderRepository(db *sqlx.DB) *OrderRepository {
	return &OrderRepository{db: db}
}

func (r *OrderRepository) Create(order *models.Order) error {
	_, err := r.db.NamedExec(`
		INSERT INTO orders (id, buyer_id, seller_id, listing_id, price, status, meeting_method, requested_at)
		VALUES (:id, :buyer_id, :seller_id, :listing_id, :price, :status, :meeting_method, now())
	`, order)
	return err
}

func (r *OrderRepository) GetByBuyerID(buyerID string) ([]models.Order, error) {
	var orders []models.Order
	err := r.db.Select(&orders, "SELECT * FROM orders WHERE buyer_id = $1 ORDER BY requested_at DESC", buyerID)
	return orders, err
}

func (r *OrderRepository) CountByBuyerID(buyerID string) (int, error) {
	var count int
	err := r.db.Get(&count, "SELECT COUNT(*) FROM orders WHERE buyer_id = $1", buyerID)
	return count, err
}

func (r *OrderRepository) GetSellerEarnings(sellerID string) (float64, error) {
	var total float64
	err := r.db.Get(&total, "SELECT COALESCE(SUM(price), 0) FROM orders WHERE seller_id = $1 AND status = 'completed'", sellerID)
	return total, err
}
