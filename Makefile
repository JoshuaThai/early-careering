# Each name followed by : defines a target. Running make dev finds dev: 
# and executes npm run dev. .PHONY tells Make that these targets are commands, 
# so a file or folder named test won’t cause make test to skip running.
.PHONY: install dev build test

build:
	cd early-careering && npm run build

start:
	cd early-careering && npm run start

dev:
	cd early-careering && npm run dev

# Docker Commmands	

up:
	docker compose up --build -d 

down:
	docker compose down

start:
	docker compose start

stop:
	docker compose stop

# Playwright Tests
test:
	npx playwright test

report:
	npx playwright show-report