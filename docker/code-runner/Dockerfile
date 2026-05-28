# Multi-stage build for different language runners
FROM node:18-alpine AS js-runner
FROM python:3.11-slim AS python-runner
FROM openjdk:17-slim AS java-runner

# Final image based on Alpine (lightweight)
FROM alpine:latest

# Install all runtimes in Alpine
RUN apk add --no-cache \
    nodejs \
    npm \
    python3 \
    py3-pip \
    openjdk17 \
    bash

# Copy Node.js from the node image
COPY --from=js-runner /usr/local/bin/node /usr/local/bin/
COPY --from=js-runner /usr/local/lib/node_modules /usr/local/lib/node_modules

# Copy Python from python image
COPY --from=python-runner /usr/local/bin/python3 /usr/local/bin/
COPY --from=python-runner /usr/local/lib/python3.11 /usr/local/lib/python3.11

# Copy Java from openjdk image
COPY --from=java-runner /usr/local/openjdk-17 /usr/local/openjdk-17

# Set Java environment variables
ENV JAVA_HOME=/usr/local/openjdk-17
ENV PATH=$JAVA_HOME/bin:$PATH

# Set Python alias
RUN ln -s /usr/local/bin/python3 /usr/local/bin/python

# Create working directory
WORKDIR /code

# Copy and set up entrypoint script
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Security: run as non-root user
RUN adduser -D -u 1000 runner
USER runner

ENTRYPOINT ["/entrypoint.sh"]