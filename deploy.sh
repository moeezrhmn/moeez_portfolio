#!/bin/bash
set -e

cd "$(dirname "$0")"

echo "Deploying moeezrehman.com..."

echo "Installing dependencies..."
npm install

echo "Building the app..."
npm run build

# One-time migration: the old standalone process held port 3000. Harmless
# once it is gone.
pm2 delete nextjs-standalone 2>/dev/null || true

echo "Starting or reloading PM2..."
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

echo "Deploy complete."
