#!/bin/bash
echo 'Installing MongoDB...'

set -euo pipefail

# force sudo
if [ "$(id -u)" -ne 0 ]; then
  exec sudo bash "$0" "$@"
fi

apt-get install -y gnupg curl

curl -fsSL https://pgp.mongodb.com/server-9.asc | \
  gpg -o /usr/share/keyrings/mongodb-server-9.gpg \
   --dearmor

ubuntuCodename=$(cat /etc/lsb-release | grep -Po "\DISTRIB_CODENAME=\K[a-z]*")

echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-9.gpg ] https://repo.mongodb.org/apt/ubuntu $ubuntuCodename/mongodb-org/9.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-9.0.list

apt-get update
apt-get install -y mongodb-org
# if this is a docker image:
mkdir -p /data/db

mongod \
  --dbpath /data/db \
  --bind_ip 127.0.0.1 \
  --logpath /tmp/mongod.log \
  --fork

# if this is an actual install:
# systemctl start mongod
