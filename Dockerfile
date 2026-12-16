FROM ubuntu:24.04

# install necessary (base) software on docker to imitate a fresh install
RUN apt-get update \
  ## Install step for initial state
  && apt-get install -y --no-install-recommends \ 
  #install git - test case 1
  # git \ 
  #install node.js and NPM
  # nodejs npm \
  # always install ca-certs
  curl \
  ca-certificates \
  #sysstat for measuring tools - this is usually installed on a machine, but ubuntu minimal doesn't have it
  sysstat \
  ## remove apt universe so we can't install anything else
  && rm -rf /var/lib/apt/lists/*

# change to the downloaded repo
WORKDIR /project

COPY install.sh install.sh

RUN ./install.sh

# clone the repo
RUN git clone https://github.com/MatWenger/servermaint /serverMaint

RUN chown -R servermaintainer /serverMaint/

USER servermaintainer

WORKDIR /serverMaint/app

# run npm install and react build
RUN bash -c 'export NVM_DIR="$HOME/.nvm"; \
    . "$NVM_DIR/nvm.sh" && \
    nvm use default && \
    npm install && \
    npm run build'


EXPOSE 3001

WORKDIR /serverMaint/server

RUN bash -c 'export NVM_DIR="$HOME/.nvm"; \
    . "$NVM_DIR/nvm.sh" && \
    nvm use default && \
    npm install'

WORKDIR /serverMaint

CMD ["bash", "./start.sh"]