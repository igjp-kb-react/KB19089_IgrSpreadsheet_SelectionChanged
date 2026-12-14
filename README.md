# IgrSpreadsheet – 選択したセルの値を取得したい

IgrSpreadsheet で選択したセルの値を取得し、画面に表示するサンプルです。
`selectionChanged` と `activeCellChanged` イベントで選択の変更を検知し、`activeSelection.cellRanges` の各範囲について `getCellValue` で値を取り出します。

詳しい解説は、KB 記事「[IgrSpreadsheet – 選択したセルの値を取得したい](https://kb.jp.infragistics.com/?p=19089)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): `IgrSpreadsheet` の `selectionChanged` / `activeCellChanged` にハンドラーを設定し、選択範囲のセル値を取得して表示しています。

## 実行方法

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
