package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"skillcycle-backend/config"
	"skillcycle-backend/middleware"
	"skillcycle-backend/models"
	"skillcycle-backend/services"
)

type ListingController struct {
	service *services.ListingService
}

func NewListingController(service *services.ListingService) *ListingController {
	return &ListingController{service: service}
}

func RegisterListingRoutes(router *gin.RouterGroup, cfg *config.Config, service *services.ListingService) {
	ctrl := NewListingController(service)

	router.GET("/", ctrl.GetAll)
	router.GET("/:id", ctrl.GetByID)
	router.GET("/my/listings", middleware.RequireAuth(cfg), ctrl.GetMyListings)
	router.POST("/", middleware.RequireAuth(cfg), ctrl.Create)
	router.DELETE("/:id", middleware.RequireAuth(cfg), ctrl.Delete)
}

func (c *ListingController) GetAll(ctx *gin.Context) {
	listings, err := c.service.ListAll()
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if category := ctx.Query("category"); category != "" && category != "All" {
		filtered := make([]models.Listing, 0, len(listings))
		for _, listing := range listings {
			if listing.Category == category || listing.SkillType == category {
				filtered = append(filtered, listing)
			}
		}
		listings = filtered
	}

	ctx.JSON(http.StatusOK, gin.H{"listings": listings})
}

func (c *ListingController) GetByID(ctx *gin.Context) {
	id := ctx.Param("id")
	listing, err := c.service.GetByID(id)
	if err != nil {
		ctx.JSON(http.StatusNotFound, gin.H{"error": "listing not found"})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"listing": listing})
}

func (c *ListingController) GetMyListings(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	listings, err := c.service.ListByUser(userID)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"listings": listings})
}

func (c *ListingController) Create(ctx *gin.Context) {
	var payload models.Listing
	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	payload.UserID = ctx.GetString("user_id")
	if err := c.service.Create(&payload); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusCreated, gin.H{"listing": payload})
}

func (c *ListingController) Delete(ctx *gin.Context) {
	id := ctx.Param("id")
	if err := c.service.Delete(id); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"status": "deleted"})
}
