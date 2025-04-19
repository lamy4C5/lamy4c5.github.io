#!/bin/bash
# Script to prepare the repository for GitHub Pages deployment
# This script moves all files from dist to the root directory

# Create a backup directory for source files
mkdir -p src_backup

# Move important source files to backup (in case you need them later)
mv src src_backup/
mv public src_backup/
mv package.json src_backup/
mv package-lock.json src_backup/
mv astro.config.mjs src_backup/
mv tailwind.config.js src_backup/
mv postcss.config.js src_backup/
mv tsconfig.json src_backup/

# Move all files from dist to root directory
cp -r dist/* .
cp -r dist/.* . 2>/dev/null || :

# Clean up - remove dist directory and other build-related files
rm -rf dist
rm -rf node_modules

echo "Files moved successfully! Your site is ready for GitHub Pages."
echo "1. Commit and push these changes to GitHub"
echo "2. Enable GitHub Pages in repository settings (Settings > Pages)"
echo "3. Set source to 'Deploy from a branch' and select 'main' branch and '/ (root)' folder" 