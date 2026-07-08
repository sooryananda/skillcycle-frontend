package services

import (
	"errors"
	"strings"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"golang.org/x/crypto/bcrypt"
	"skillcycle-backend/models"
	"skillcycle-backend/repository"
	"skillcycle-backend/utils"
)

type AuthService struct {
	users      *repository.UserRepository
	jwtSecret  string
	expireMins int
}

func NewAuthService(db *sqlx.DB, jwtSecret string, expireMins int) *AuthService {
	return &AuthService{
		users:      repository.NewUserRepository(db),
		jwtSecret:  jwtSecret,
		expireMins: expireMins,
	}
}

func (s *AuthService) Register(name, email, phone, role, password string) (*models.User, string, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	if _, err := s.users.GetByEmail(email); err == nil {
		return nil, "", errors.New("email already in use")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, "", err
	}

	user := &models.User{
		ID:           uuid.NewString(),
		Name:         name,
		Email:        email,
		Phone:        phone,
		Role:         role,
		PasswordHash: string(hash),
	}

	if err := s.users.Create(user); err != nil {
		return nil, "", err
	}

	token, err := utils.GenerateToken(s.jwtSecret, user.ID, user.Email, user.Role, s.expireMins)
	return user, token, err
}

func (s *AuthService) Login(email, password string) (*models.User, string, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	user, err := s.users.GetByEmail(email)
	if err != nil {
		return nil, "", errors.New("invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)); err != nil {
		return nil, "", errors.New("invalid credentials")
	}

	token, err := utils.GenerateToken(s.jwtSecret, user.ID, user.Email, user.Role, s.expireMins)
	return user, token, err
}

func (s *AuthService) GetUserByID(userID string) (*models.User, error) {
	return s.users.GetByID(userID)
}

func (s *AuthService) UpdateProfile(userID, name, phone, secondaryRole string) (*models.User, error) {
	user, err := s.users.GetByID(userID)
	if err != nil {
		return nil, err
	}

	user.Name = name
	user.Phone = phone
	user.SecondaryRole = secondaryRole

	if err := s.users.UpdateProfile(user); err != nil {
		return nil, err
	}

	return user, nil
}

