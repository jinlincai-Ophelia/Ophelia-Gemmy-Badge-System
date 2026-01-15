#!/bin/bash
head -n 794 /tmp/sandbox/src/app/App.tsx > /tmp/part1.txt
tail -n +799 /tmp/sandbox/src/app/App.tsx > /tmp/part2.txt  
cat /tmp/part1.txt /tmp/part2.txt > /tmp/sandbox/src/app/App.tsx
