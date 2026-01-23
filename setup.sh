#!/bin/bash

DEST="$HOME/.opencode"
PLUGINS_DEST="$DEST/plugins"

echo "Setting up OpenCode Atlas..."

mkdir -p "$DEST"
mkdir -p "$PLUGINS_DEST"

if [ -d "opencode" ]; then
    echo "Copying opencode directory contents to $DEST..."
    cp -rf opencode/* "$DEST/"
else
    echo "Warning: 'opencode' directory not found in current path."
fi

if [ -f "src/atlas.ts" ]; then
    echo "Copying src/atlas.ts to $PLUGINS_DEST..."
    cp -f "src/atlas.ts" "$PLUGINS_DEST/"
else
    echo "Warning: 'src/atlas.ts' not found."
fi

echo "Setup complete."
