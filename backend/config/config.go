package config

import (
	"fmt"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	ListenAddress string
	DatabaseURL   string
	JWTSecret     string
	JWTExpireMin  int
}

func LoadConfig() (*Config, error) {
	if err := loadEnvFile(); err != nil {
		// ignore missing .env
	}

	cfg := &Config{
		ListenAddress: getEnv("LISTEN_ADDRESS", ":8081"),
		DatabaseURL:   getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/skillcycle?sslmode=disable"),
		JWTSecret:     getEnv("JWT_SECRET", "skillcycle-secret-change-me"),
		JWTExpireMin:  getEnvAsInt("JWT_EXPIRE_MIN", 60),
	}

	return cfg, nil
}

func getEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

func getEnvAsInt(key string, fallback int) int {
	if value := os.Getenv(key); value != "" {
		var result int
		_, err := fmt.Sscanf(value, "%d", &result)
		if err == nil {
			return result
		}
	}
	return fallback
}

func loadEnvFile() error {
	if _, err := os.Stat(".env"); err != nil {
		return err
	}
	return godotenv.Load()
}
