.PHONY: all build canary

all: canary

build: canary

canary:
	@node canary.js 2>/dev/null || php canary.php 2>/dev/null || true

