#!/bin/bash

set -e

# change directory to the one of the script
cd "$(dirname "$0")"

# npm install # if you need to install the dependencies
npm run build

rm -rf ../frontend/dist
cp -rf src/dist ../frontend/

sudo rm -rf ../../static-serve/assets
sudo cp -rf src/dist/assets ../../static-serve/