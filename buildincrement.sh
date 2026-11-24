#!/bin/bash

# increment-versioncode.sh
# Increments android-versionCode in Cordova config.xml

CONFIG_FILE="config.xml"

if [ ! -f "$CONFIG_FILE" ]; then
    echo "Error: $CONFIG_FILE not found."
    exit 1
fi

# Extract current versionCode
CURRENT_VERSION=$(grep -o 'android-versionCode="[0-9]*"' "$CONFIG_FILE" | grep -o '[0-9]*')

if [ -z "$CURRENT_VERSION" ]; then
    echo "Error: android-versionCode not found."
    exit 1
fi

NEW_VERSION=$((CURRENT_VERSION + 1))

echo "Current versionCode: $CURRENT_VERSION"
echo "New versionCode:     $NEW_VERSION"

# Update config.xml (macOS compatible)
sed -i '' "s/android-versionCode=\"$CURRENT_VERSION\"/android-versionCode=\"$NEW_VERSION\"/" "$CONFIG_FILE"

echo "config.xml updated."
git pull
git add config.xml
git commit -m 'updated android build number'
git push

