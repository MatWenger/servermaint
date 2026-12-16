if [ -f /.dockerenv ]; then
  userdel -rf servermaintainer
  useradd -m servermaintainer
  passwd -d servermaintainer
else
  sudo userdel -rf servermaintainer
  sudo useradd -m servermaintainer
  sudo passwd -d servermaintainer
fi

mkdir /var/servermaintainer
