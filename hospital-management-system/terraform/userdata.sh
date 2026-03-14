#!/bin/bash
set -e
apt-get update -y
apt-get install -y docker.io
systemctl enable docker
systemctl start docker
# Kubernetes tools (optional - uncomment if using k8s on VM)
# curl -s https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key add -
# echo "deb https://apt.kubernetes.io/ kubernetes-xenial main" > /etc/apt/sources.list.d/kubernetes.list
# apt-get update && apt-get install -y kubelet kubeadm kubectl
# systemctl enable kubelet
