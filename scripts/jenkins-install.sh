#!/bin/bash

set -e

apt-get update -y

# Install Java
apt-get install -y fontconfig openjdk-21-jre

# Install Git
apt-get install -y git

# Install Docker
apt-get install -y docker.io

systemctl enable docker
systemctl start docker

usermod -aG docker ubuntu
usermod -aG docker jenkins || true

# Install AWS CLI
apt-get install -y unzip curl

curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "/tmp/awscliv2.zip"

cd /tmp
unzip awscliv2.zip
./aws/install

