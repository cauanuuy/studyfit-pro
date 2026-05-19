#!/bin/sh
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
cd /Users/cn7/studyfit-pro
exec node node_modules/next/dist/bin/next dev --webpack
