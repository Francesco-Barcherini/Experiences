#!/bin/bash

set -e

# npm install
npm run build

cp -rf src/dist ../frontend/
sudo cp -rf src/dist/assets ../../static-serve/