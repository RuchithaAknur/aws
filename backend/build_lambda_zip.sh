#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILD_DIR="$SCRIPT_DIR/lambda-package"
ZIP_FILE="$SCRIPT_DIR/backend.zip"
LAMBDA_PLATFORM="${LAMBDA_PLATFORM:-manylinux2014_x86_64}"
LAMBDA_PYTHON_VERSION="${LAMBDA_PYTHON_VERSION:-3.12}"
LAMBDA_ABI="${LAMBDA_ABI:-cp312}"

rm -rf "$BUILD_DIR" "$ZIP_FILE"
mkdir -p "$BUILD_DIR"

python3 -m pip install \
  --requirement "$SCRIPT_DIR/requirements.txt" \
  --target "$BUILD_DIR" \
  --platform "$LAMBDA_PLATFORM" \
  --python-version "$LAMBDA_PYTHON_VERSION" \
  --implementation cp \
  --abi "$LAMBDA_ABI" \
  --only-binary=:all: \
  --upgrade

cp "$SCRIPT_DIR/main.py" "$BUILD_DIR/main.py"
find "$BUILD_DIR" -type d -name "__pycache__" -prune -exec rm -rf {} +
find "$BUILD_DIR" -type f -name "*.pyc" -delete

(
  cd "$BUILD_DIR"
  zip -r "$ZIP_FILE" . -x "backend.zip" "*.pyc" "*/__pycache__/*"
)

echo "Created $ZIP_FILE"
