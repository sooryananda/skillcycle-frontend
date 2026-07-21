package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"skillcycle-backend/config"
	"skillcycle-backend/middleware"
	"skillcycle-backend/services"
)

type DashboardController struct {
	service *services.DashboardService
}

func NewDashboardController(service *services.DashboardService) *DashboardController {
	return &DashboardController{service: service}
}

func RegisterDashboardRoutes(router *gin.RouterGroup, cfg *config.Config, service *services.DashboardService) {
	ctrl := NewDashboardController(service)
	router.GET("/overview", middleware.RequireAuth(cfg), ctrl.Overview)
}

func (c *DashboardController) Overview(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	overview, activities, err := c.service.GetOverview(userID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"overview": overview, "recent_activities": activities})
}
