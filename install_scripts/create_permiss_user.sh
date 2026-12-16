if [ -f /.dockerenv ]; then
if ! id servermaintainer >/dev/null 2>&1; then
  useradd -m -s /bin/bash servermaintainer
fi
else
  sudo userdel -rf servermaintainer
  sudo useradd -m servermaintainer
  sudo passwd -d servermaintainer
fi

mkdir /var/servermaintainer
