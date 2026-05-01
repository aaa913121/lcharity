git rm -r --cached lcharity-web/node_modules/ 2>/dev/null
git rm -r --cached lcharity-web/dist/ 2>/dev/null
git rm -r --cached lcharity-api/vendor/ 2>/dev/null
git rm -r --cached lcharity-api/public/build/ 2>/dev/null
git rm -r --cached lcharity-api/storage/ 2>/dev/null
git rm -r --cached lcharity-api/bootstrap/cache/ 2>/dev/null
git commit -m "Strip directories" 2>/dev/null
