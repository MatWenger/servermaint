#!/bin/bash

set -eo pipefail

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
# [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion

nvm use default

# if this is a docker image:
if [ -f /.dockerenv ]; then
  mkdir -p /serverMaint/data/db
  mongod \
    --dbpath /serverMaint/data/db \
    --bind_ip 127.0.0.1 \
    --logpath /tmp/mongod.log \
    --fork
else
  if systemctl is-active --quiet mongod; then
    echo 'Mongo is running'
  else
    systemctl start mongod;
    sleep 1
  fi
fi

sleep 1

mongosh --file testdata/database.js
echo 'Mongo collections loaded'

sleep 10
#IF DEMO MODE
# mongosh --file data.js

cd server

bash -ec '
  export NVM_DIR="$HOME/.nvm"
  . "$NVM_DIR/nvm.sh"
  nvm use default
  exec npm start
'