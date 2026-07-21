package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"skillcycle-backend/config"
	"skillcycle-backend/middleware"
	"skillcycle-backend/services"
)

type MarketBookingController struct {
	service *services.MarketBookingService
}

func NewMarketBookingController(service *services.MarketBookingService) *MarketBookingController {
	return &MarketBookingController{service: service}
}

func RegisterMarketBookingRoutes(router *gin.RouterGroup, cfg *config.Config, service *services.MarketBookingService) {
	ctrl := NewMarketBookingController(service)
	router.POST("/book", middleware.RequireAuth(cfg), ctrl.BookSlot)
	router.GET("/my", middleware.RequireAuth(cfg), ctrl.GetMyBookings)
}

func (c *MarketBookingController) BookSlot(ctx *gin.Context) {
	var payload struct {
		Role        string `json:"role" binding:"required"`
		MarketDate  string `json:"market_date" binding:"required"`
		Location    string `json:"location" binding:"required"`
		Description string `json:"description"`
	}
	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID := ctx.GetString("user_id")
	booking, err := c.service.BookSlot(userID, payload.Role, payload.MarketDate, payload.Location, payload.Description)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{"booking": booking})
}

func (c *MarketBookingController) GetMyBookings(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	bookings, err := c.service.ListByUser(userID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"bookings": bookings})
}
