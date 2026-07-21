package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"skillcycle-backend/config"
	"skillcycle-backend/middleware"
	"skillcycle-backend/services"
)

type AuthController struct {
	service *services.AuthService
}

func NewAuthController(dbService *services.AuthService) *AuthController {
	return &AuthController{service: dbService}
}

func RegisterRoutes(router *gin.RouterGroup, cfg *config.Config, authService *services.AuthService) {
	ctrl := NewAuthController(authService)
	auth := router.Group("/auth")
	{
		auth.POST("/register", ctrl.Register)
		auth.POST("/login", ctrl.Login)
		auth.GET("/health", ctrl.Health)
		auth.GET("/profile", middleware.RequireAuth(cfg), ctrl.GetProfile)
		auth.PUT("/profile", middleware.RequireAuth(cfg), ctrl.UpdateProfile)
	}
}

func (c *AuthController) Register(ctx *gin.Context) {
	var payload struct {
		Name     string `json:"name" binding:"required"`
		Email    string `json:"email" binding:"required,email"`
		Phone    string `json:"phone" binding:"required"`
		Role     string `json:"role" binding:"required"`
		Password string `json:"password" binding:"required,min=6"`
	}

	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user, token, err := c.service.Register(payload.Name, payload.Email, payload.Phone, payload.Role, payload.Password)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{"user": user, "token": token})
}

func (c *AuthController) Login(ctx *gin.Context) {
	var payload struct {
		Email    string `json:"email" binding:"required,email"`
		Password string `json:"password" binding:"required"`
	}
	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user, token, err := c.service.Login(payload.Email, payload.Password)
	if err != nil {
		ctx.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"user": user, "token": token})
}

func (c *AuthController) Health(ctx *gin.Context) {
	ctx.JSON(http.StatusOK, gin.H{"status": "ok"})
}

func (c *AuthController) GetProfile(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	user, err := c.service.GetUserByID(userID)
	if err != nil {
		ctx.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{"user": user})
}

func (c *AuthController) UpdateProfile(ctx *gin.Context) {
	userID := ctx.GetString("user_id")
	var payload struct {
		Name          string `json:"name" binding:"required"`
		Phone         string `json:"phone" binding:"required"`
		SecondaryRole string `json:"secondary_role"`
	}
	if err := ctx.ShouldBindJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user, err := c.service.UpdateProfile(userID, payload.Name, payload.Phone, payload.SecondaryRole)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"user": user})
}
