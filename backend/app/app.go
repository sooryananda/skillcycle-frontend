package app

import (
	"log"
	"skillcycle-backend/config"
	"skillcycle-backend/database"
	"skillcycle-backend/routes"
	"skillcycle-backend/services"

	"github.com/gin-gonic/gin"
)

func Start() {
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("failed to load config: %v", err)
	}

	db, err := database.Connect(cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("failed to connect to database: %v", err)
	}

	defer db.Close()

	if err := database.Migrate(db); err != nil {
		log.Fatalf("failed to migrate database: %v", err)
	}

	router := gin.Default()
	router.Use(database.DBMiddleware(db))

	authService := services.NewAuthService(db, cfg.JWTSecret, cfg.JWTExpireMin)
	activityService := services.NewActivityService(db)
	listingService := services.NewListingService(db)
	dashboardService := services.NewDashboardService(db, activityService)
	orderService := services.NewOrderService(db)
	marketBookingService := services.NewMarketBookingService(db, activityService)

	routes.RegisterRoutes(router, cfg, authService, listingService, dashboardService, orderService, marketBookingService)

	address := cfg.ListenAddress
	log.Printf("starting server on %s", address)
	if err := router.Run(address); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}
