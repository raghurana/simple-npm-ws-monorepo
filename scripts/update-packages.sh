#!/usr/bin/env sh

set -eu

npx --no-install npm-check-updates --upgrade --workspaces --peer
npm install
npm audit