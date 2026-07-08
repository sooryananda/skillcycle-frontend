package routes

import (
	"skillcycle-backend/config"
	"skillcycle-backend/controllers"
	"skillcycle-backend/services"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(router *gin.Engine, cfg *config.Config, authService *services.AuthService, listingService *services.ListingService, dashboardService *services.DashboardService, orderService *services.OrderService, marketBookingService *services.MarketBookingService) {
	root := router.Group("/api")

	controllers.RegisterRoutes(root, cfg, authService)
	controllers.RegisterListingRoutes(root.Group("/listings"), cfg, listingService)
	controllers.RegisterDashboardRoutes(root.Group("/dashboard"), cfg, dashboardService)
	controllers.RegisterOrderRoutes(root.Group("/orders"), cfg, orderService)
	controllers.RegisterMarketBookingRoutes(root.Group("/market-bookings"), cfg, marketBookingService)
}
