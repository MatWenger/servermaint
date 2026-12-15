#!/bin/bash

set -eo pipefail

export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"

nvm use default

# if this is a docker image:
mkdir -p /data/db

mongod \
  --dbpath /data/db \
  --bind_ip 127.0.0.1 \
  --logpath /tmp/mongod.log \
  --fork

# if this is an actual install:
# systemctl start mongod

cd server

exec npm start