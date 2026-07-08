package models

import "encoding/json"

type User struct {
	ID            string `db:"id" json:"id"`
	Name          string `db:"name" json:"name"`
	Email         string `db:"email" json:"email"`
	Phone         string `db:"phone" json:"phone"`
	Role          string `db:"role" json:"role"`
	SecondaryRole string `db:"secondary_role" json:"secondary_role"`
	PasswordHash  string `db:"password_hash" json:"-"`
	CreatedAt     string `db:"created_at" json:"created_at"`
}

type Listing struct {
	ID                 string  `db:"id" json:"id"`
	Title              string  `db:"title" json:"title"`
	Description        string  `db:"description" json:"description"`
	Price              float64 `db:"price" json:"price"`
	Category           string  `db:"category" json:"category"`
	Condition          string  `db:"condition" json:"condition"`
	Location           string  `db:"location" json:"location"`
	ImageURL           string  `db:"image_url" json:"image_url"`
	MarketDate         string  `db:"market_date" json:"market_date"`
	VerificationMethod string  `db:"verification_method" json:"verification_method"`
	MeetupAddress      string  `db:"meetup_address" json:"meetup_address"`
	UserID             string  `db:"user_id" json:"user_id"`
	SkillType          string  `db:"skill_type" json:"skill_type"`
	IsCustomOrder      bool    `db:"is_custom_order" json:"is_custom_order"`
	CreatedAt          string  `db:"created_at" json:"created_at"`
	User               *User   `json:"user" db:"-"`
}

type Order struct {
	ID            string  `db:"id" json:"id"`
	BuyerID       string  `db:"buyer_id" json:"buyer_id"`
	SellerID      string  `db:"seller_id" json:"seller_id"`
	ListingID     string  `db:"listing_id" json:"listing_id"`
	Price         float64 `db:"price" json:"price"`
	Status        string  `db:"status" json:"status"`
	MeetingMethod string  `db:"meeting_method" json:"meeting_method"`
	RequestedAt   string  `db:"requested_at" json:"requested_at"`
}

type UserActivity struct {
	ID        string          `db:"id" json:"id"`
	UserID    string          `db:"user_id" json:"user_id"`
	Action    string          `db:"action" json:"action"`
	Metadata  json.RawMessage `db:"metadata" json:"metadata"`
	CreatedAt string          `db:"created_at" json:"created_at"`
}

type MarketEvent struct {
	ID          string `db:"id" json:"id"`
	Title       string `db:"title" json:"title"`
	Description string `db:"description" json:"description"`
	EventDate   string `db:"event_date" json:"event_date"`
	Location    string `db:"location" json:"location"`
	CreatedAt   string `db:"created_at" json:"created_at"`
}

type MarketBooking struct {
	ID        string       `db:"id" json:"id"`
	EventID   string       `db:"event_id" json:"event_id"`
	UserID    string       `db:"user_id" json:"user_id"`
	Role      string       `db:"role" json:"role"`
	Status    string       `db:"status" json:"status"`
	CreatedAt string       `db:"created_at" json:"created_at"`
	Event     *MarketEvent `json:"event" db:"-"`
}

type DashboardOverview struct {
	TotalListings int     `json:"total_listings"`
	MyListings    int     `json:"my_listings"`
	MyOrders      int     `json:"my_orders"`
	ActiveSlots   int     `json:"active_slots"`
	WalletBalance float64 `json:"wallet_balance"`
	TrustScore    float64 `json:"trust_score"`
	TrustScoreSub string  `json:"trust_score_sub"`
}
