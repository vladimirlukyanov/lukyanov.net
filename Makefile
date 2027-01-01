.PHONY: cloud build clean sync prune watch html video

CURRENT_DIR := $(PWD)
SCSSLEON_DIR := ~/Developer/my/scssleon
# Read only when a target needs it
CLOUDFRONT_ID = $(shell docker container run --rm -v ~/.aws:/root/.aws -v ${CURRENT_DIR}/cloud:/tf --workdir /tf hashicorp/terraform:latest output -raw cloudfront_id)
# 1 year
CACHE_CONTROL := 31536000

include .env

# Takes the latest local astro-kompressor (see compose.yaml), then builds
BUILD := rm -rf node_modules/@nulllogic/astro-kompressor && npm i -f --no-audit --no-fund && npm run build

cloud:
	@echo "[Applying TerraForm]"
	docker container run -it --rm -v ~/.aws:/root/.aws -e TF_VAR_google_site_verification=$(TF_VAR_google_site_verification) -v ${CURRENT_DIR}/cloud:/tf --workdir /tf hashicorp/terraform:latest init
	docker container run -it --rm -v ~/.aws:/root/.aws -e TF_VAR_google_site_verification=$(TF_VAR_google_site_verification) -v ${CURRENT_DIR}/cloud:/tf --workdir /tf hashicorp/terraform:latest plan
	docker container run -it --rm -v ~/.aws:/root/.aws \
			-e TF_VAR_google_site_verification=$(TF_VAR_google_site_verification) \
			-v ${CURRENT_DIR}/cloud:/tf \
			--workdir /tf hashicorp/terraform:latest apply

build:
	@echo "[Building Docker image]"
	docker build -t lukyanov . -f ${CURRENT_DIR}/.config/docker/watch.Dockerfile

watch:
	@echo "✨👉 \033[0;32mRunning\033[0m Docker 🐳 lukyanov.net (Astro)"
	docker compose up --remove-orphans

html :
	docker compose run --rm -e INDEXNOW_KEY="--blank--" astro sh -c "$(BUILD)"

# Homepage video: every size and format from one original (.config/video/convert.sh, settings in NAME.sh)
#   make video NAME=journey SRC=$HOME/Downloads/original.mp4
video :
	docker run --rm -v "$(abspath $(SRC))":/src:ro -v ${CURRENT_DIR}/backend/src/assets/video/$(NAME):/out \
		-v ${CURRENT_DIR}/.config/video:/config:ro -e NAME=$(NAME) \
		alpine:latest sh -c "apk add -q --no-cache ffmpeg && sh /config/convert.sh"

AWS := docker run --rm -v ~/.aws:/root/.aws -v ${CURRENT_DIR}/frontend:/dist:ro public.ecr.aws/aws-cli/aws-cli:latest

# Order matters: assets first, then the pages that use them, so the live site never links
# to a missing file. Every step stops the publish if it fails.
# Nothing is deleted: `make prune` removes files the current build no longer has.
sync :
	docker compose run --rm astro sh -c "$(BUILD)"
	@echo "[1/2 Uploading website to lukyanov.net]"
	$(AWS) s3 sync /dist/_astro s3://lukyanov.net/_astro --size-only --no-progress --exclude "*.DS_Store" --cache-control "max-age=${CACHE_CONTROL}"
	$(AWS) s3 sync /dist s3://lukyanov.net --no-progress --exclude "_astro/*" --exclude "llms.txt" --exclude "*.DS_Store"
	@# S3 guesses text/plain without a charset, and browsers then garble Cyrillic and umlauts
	$(AWS) s3 cp /dist/llms.txt s3://lukyanov.net/llms.txt --no-progress --content-type "text/plain; charset=utf-8"
	@echo "[2/2 Refreshing the CloudFront cache]"
	@dist=${CLOUDFRONT_ID}; \
		id=$$($(AWS) cloudfront create-invalidation --distribution-id $$dist --paths '/*' --query Invalidation.Id --output text) && \
		$(AWS) cloudfront wait invalidation-completed --distribution-id $$dist --id $$id

# Run after `make sync`: deletes files from lukyanov.net that are not in frontend/
prune :
	$(AWS) s3 sync /dist s3://lukyanov.net --size-only --delete --no-progress --exclude "*.DS_Store"

clean :
	docker compose down --rmi all -v --remove-orphans