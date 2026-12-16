#!/bin/bash

# force sudo - docker runs everything as sudo, so we've gotta be careful with that
if [ "$(id -u)" -ne 0 ]; then
  exec sudo bash "$0" "$@"
fi

hasGitStr=$(which git)
uninstallGit=0

hasNodeStr=$(which node)

hasMongo=$(which mongo)


if ((${#hasGitStr} > 0)); then
  echo 'Git is already installed'
else
  echo "Installing git. This will be removed after install is complete"
  sleep 3
  apt-get update && apt-get install -y git || exit 1
  uninstallGit=1
fi

  mv install.sh install.sh.downloaded || exit 1
  git init || exit 1
  git remote add origin https://github.com/MatWenger/servermaint.git 
  git fetch origin main || exit 1
  git checkout -b main --track origin/main || exit 1
  mv install.sh.downloaded install.sh || exit 1

  bash install_scripts/create_permiss_user.sh
  runuser -u servermaintainer -- bash install_scripts/install_node.sh


if ((${#hasMongo} > 0)); then
  echo 'Mongo is installed'
else 
  bash install_scripts/install_mongo.sh
fi

if [ "${DEMO_MODE:-false}" = "true" ]; then
  echo "demo mode - we need to init the mongo db"
fi;