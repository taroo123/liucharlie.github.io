# 作品集網站

純 HTML/CSS/JS，可直接部署到 GitHub Pages。

## 要填的地方

- `index.html`：搜尋「你的名字」「你的帳號」「you@example.com」並替換，填寫自我介紹與技能
- `projects.js`：編輯作品清單（標題、簡介、標籤、圖片、連結）
- 作品截圖放在 `images/` 資料夾，並在 `projects.js` 的 `image` 填 `images/檔名.png`

## 部署到 GitHub Pages

1. 在 GitHub 建立名為 `<你的帳號>.github.io` 的公開 repo（不要勾選建立 README）
2. 在此資料夾執行：

   ```bash
   git remote add origin https://github.com/<你的帳號>/<你的帳號>.github.io.git
   git push -u origin main
   ```

3. 到 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main` / `(root)`，按 Save
4. 約 1–2 分鐘後網站會出現在 `https://<你的帳號>.github.io`
