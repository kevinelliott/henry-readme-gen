#!/bin/bash
cd /home/kevin/builds/henry-readme-gen

claude --dangerously-skip-permissions -p "$(cat /tmp/henry-readme-gen-prompt.txt)"
