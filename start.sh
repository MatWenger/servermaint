#!/bin/bash

set -eo pipefail

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
# [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion

nvm use default

# if this is a docker image:
if [ -f /.dockerenv ]; then
  mkdir -p /data/db
  mongod \
    --dbpath /data/db \
    --bind_ip 127.0.0.1 \
    --logpath /tmp/mongod.log \
    --fork
else
  if systemctl is-active --quiet mongod; then
    echo 'Mongo is running'
  else
    systemctl start mongod;
    sleep 5
  fi
  mongosh --file testdata/database.js
fi




# if this is an actual install:
# systemctl start mongod


# echo $(pwd)
# cat -n testdata/database.js
# mongosh --file testdata/database.js

cd server

#IF DEMO MODE
# mongosh --file data.js
exec npm start