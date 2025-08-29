app/format:
	yarn format

app/format/check:
	yarn format:check

app/prod/build:
	yarn build

app/prod/build: app/format/check
	yarn build

app/prod/start: app/format/check
	yarn start

app/dev/start:
	yarn dev

app/docker/start: app/docker/stop
	docker compose up -d

app/docker/stop:
	docker compose down
