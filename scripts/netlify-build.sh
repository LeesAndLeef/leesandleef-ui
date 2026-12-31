#!/bin/sh
set -eu

SOPS_VERSION=3.13.3
SOPS_SHA256=e5bec3346a873ae91d871550f3e698c1aad962aff462a080e40f25fde17fef6b
SOPS_DIR="$(mktemp -d)"

curl -fsSLo "$SOPS_DIR/sops" "https://github.com/getsops/sops/releases/download/v$SOPS_VERSION/sops-v$SOPS_VERSION.linux.amd64"
echo "$SOPS_SHA256  $SOPS_DIR/sops" | sha256sum -c -
chmod +x "$SOPS_DIR/sops"

"$SOPS_DIR/sops" decrypt --output-type json --output secrets/config.json secrets/config.production.enc.json
yarn build
