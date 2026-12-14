import { useRef, useState } from "react";
import { IgrSpreadsheet } from "@infragistics/igniteui-react-spreadsheet";

// ダミーデータ(1行目はヘッダー)
const data = [
  ["ID", "商品名", "カテゴリ", "単価", "数量"],
  [1001, "ノートPC", "PC", 98000, 1],
  [1002, "マウス", "周辺機器", 2500, 4],
  [1003, "キーボード", "周辺機器", 4800, 7],
  [1004, "モニター", "ディスプレイ", 32000, 10],
];

// 大量選択(列全体など)での負荷対策
const MAX_CELLS = 2000;

export const App = () => {
  const spreadsheetRef = useRef<IgrSpreadsheet | null>(null);
  const [output, setOutput] = useState("(セルを選択してください)");

  // スプレッドシート初期化時にデータを設定
  const onRef = (spreadsheet: IgrSpreadsheet | null) => {
    spreadsheetRef.current = spreadsheet;
    if (!spreadsheet) return;
    const ws = spreadsheet.activeWorksheet;
    if (!ws) return;
    data.forEach((row, r) =>
      row.forEach((v, c) => ws.rows(r).setCellValue(c, v)),
    );
  };

  // 選択中のセル範囲の値を取得して表示
  const showSelection = () => {
    const spreadsheet = spreadsheetRef.current;
    const ws = spreadsheet?.activeWorksheet;
    if (!spreadsheet || !ws) return;

    const blocks: string[] = [];
    // 選択範囲を取得
    const ranges = spreadsheet.activeSelection.cellRanges;
    for (let i = 0; i < ranges.count; i++) {
      const r = ranges.item(i);
      const cols = Math.min(r.lastColumn - r.firstColumn + 1, MAX_CELLS);
      const rows = Math.min(
        r.lastRow - r.firstRow + 1,
        Math.max(1, Math.floor(MAX_CELLS / cols)),
      );
      const lines: string[] = [];
      for (let row = r.firstRow; row < r.firstRow + rows; row++) {
        const values: string[] = [];
        for (let col = r.firstColumn; col < r.firstColumn + cols; col++) {
          values.push(JSON.stringify(ws.rows(row).getCellValue(col)));
        }
        lines.push(`      [${values.join(", ")}]`);
      }
      const address = `${r.firstRow + 1}行${r.firstColumn + 1}列〜${r.lastRow + 1}行${r.lastColumn + 1}列`;
      blocks.push(
        `  {\n    "address": "${address}",\n    "values": [\n${lines.join(",\n")}\n    ]\n  }`,
      );
    }
    setOutput(`[\n${blocks.join(",\n")}\n]`);
  };

  return (
    <div
      style={{
        maxWidth: 600,
        padding: 24,
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <IgrSpreadsheet
        ref={onRef}
        width="600px"
        height="300px"
        selectionChanged={showSelection}
        activeCellChanged={showSelection}
      />
      <pre
        style={{
          margin: 0,
          padding: 12,
          background: "#f5f5f5",
          minHeight: 120,
          overflow: "auto",
        }}
      >
        {output}
      </pre>
    </div>
  );
};
