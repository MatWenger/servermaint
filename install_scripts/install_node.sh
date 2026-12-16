#!/bin/bash
echo 'Installing Node.js and NVM...'

set -euo pipefail

apt-get install -y curl

echo 'Installing NVM (Node Version Manager)...'
(
  set -o pipefail
  curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
)

runuser -u servermaintainer -- bash -ec '
  echo "User: $(id -un)"
  echo "HOME=$HOME"
  echo "NVM_DIR=${NVM_DIR:-unset}"
  ls -l "$HOME/.nvm/nvm.sh"
'

sleep 10

export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh" || exit 1

nvm install 22.22.0
echo $(node --version)