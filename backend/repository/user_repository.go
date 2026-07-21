package repository

import (
	"github.com/jmoiron/sqlx"
	"skillcycle-backend/models"
)

type UserRepository struct {
	db *sqlx.DB
}

func NewUserRepository(db *sqlx.DB) *UserRepository {
	return &UserRepository{db: db}
}

func (r *UserRepository) Create(user *models.User) error {
	_, err := r.db.NamedExec(`
		INSERT INTO users (id, name, email, phone, role, secondary_role, password_hash, created_at)
		VALUES (:id, :name, :email, :phone, :role, :secondary_role, :password_hash, now())
	`, user)
	return err
}

func (r *UserRepository) UpdateProfile(user *models.User) error {
	_, err := r.db.NamedExec(`
		UPDATE users
		SET name = :name,
		    phone = :phone,
		    secondary_role = :secondary_role
		WHERE id = :id
	`, user)
	return err
}

func (r *UserRepository) GetByEmail(email string) (*models.User, error) {
	var user models.User
	err := r.db.Get(&user, "SELECT * FROM users WHERE email = $1", email)
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *UserRepository) GetByID(id string) (*models.User, error) {
	var user models.User
	err := r.db.Get(&user, "SELECT * FROM users WHERE id = $1", id)
	if err != nil {
		return nil, err
	}
	return &user, nil
}
