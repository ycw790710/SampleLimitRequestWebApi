# 開發與建置

使用 Node.js 22.12 以上的 22.x、24.x，或 26 以上版本。在此目錄執行：

```powershell
npm ci
npm start
```

正式版建置：

```powershell
npm run build
```

建置會先執行 TypeScript 檢查，再由 Vite 輸出至 `build/`。

```powershell
npm test
npm run preview
```

`npm test` 使用 Vitest 執行一次測試；`npm run test:watch` 啟動監看模式。
`npm run preview` 可在本機預覽正式版建置結果。

保留既有 `.env.development`、`.env.production`、`.env.test` 及
`REACT_APP_*` 變數名稱，程式透過 `import.meta.env` 讀取。
`npm start` 依 `PORT` 設定連接埠（目前為 `59004`），並依 `HTTPS=true`
啟用自簽憑證 HTTPS。`PUBLIC_URL` 可設定部署時的資源基底路徑。

# 附註

### openapi-generator-cli
https://openapi-generator.tech/docs/generators/typescript/

會是camelCase, 對不上的屬性是undefined
java -jar openapi-generator-cli.jar generate -i http://localhost:5160/swagger/v1/swagger.json -g typescript-fetch -o sample-limit-request-status-web/src/apis/servers/

會是PascalCase, 對上的屬性仍然是undefined..
java -jar openapi-generator-cli.jar generate -i http://localhost:5160/swagger/v1/swagger.json -g typescript-fetch -o sample-limit-request-status-web/src/apis/servers/ --additional-properties=modelPropertyNaming=PascalCase
