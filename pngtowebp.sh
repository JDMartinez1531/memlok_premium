#!/bin/bash

for file in *.png; do
    [ -f "$file" ] || continue
    cwebp -lossless "$file" -o "${file%.png}.webp"
done