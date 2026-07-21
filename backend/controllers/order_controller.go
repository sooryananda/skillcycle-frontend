package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"skillcycle-backend/config"
	"skillcycle-backend/middleware"
	"skillcycle-backend/models"
	"skillcycle-backend/services"
)

type OrderController struct {
	service *services.OrderService
}

func NewOrderController(service *services.OrderService) *OrderController {
	return &OrderController{service: service}
}

func RegisterOrderRoutes(router *gin.RouterGroup, cfg *config.Config, service *services.OrderService) {
	ctrl := NewOrderController(service)

	router.GET("/my", middleware.RequireAuth(cfg), ctrl.GetMyOrders)
	router.POST("/", middleware.RequireAuth(cfg), ctrl.CreateOrder)
}

func (c *OrderController) GetMyOrders(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	orders, err := c.service.ListByBuyer(userID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"orders": orders})
}

func (c *OrderController) CreateOrder(ctx *gin.Context) {
	var payload models.Order
	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	payload.BuyerID = ctx.GetString("user_id")
	if err := c.service.Create(&payload); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{"order": payload})
}
