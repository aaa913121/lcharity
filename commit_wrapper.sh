#!/bin/bash
git rm -rf --cached . > /dev/null 2>&1
git add .gitignore README.md
git add lcharity-web/src/ lcharity-web/vite.config.ts lcharity-web/vitest.config.ts lcharity-web/tsconfig.json lcharity-web/tsconfig.app.json lcharity-web/tsconfig.node.json lcharity-web/index.html lcharity-web/package.json lcharity-web/eslint.config.ts lcharity-web/env.d.ts lcharity-web/.prettierrc.json lcharity-web/.oxlintrc.json
git add lcharity-api/app/ lcharity-api/config/ lcharity-api/database/ lcharity-api/routes/ lcharity-api/tests/ lcharity-api/bootstrap/ lcharity-api/composer.json lcharity-api/.env.example
git commit -m "Initialize Laravel backend and Vue frontend tracking specific source folders"
