/* 
  File: items.js
  Author: UG.
  Created: 2025-08-02
  Last Updated: 2026-12-03
  Description: 
    各カテゴリ（X68000、艦これ など）のアイテム定義を格納するデータファイル。
    HTML本体から <script src="items.js"> により読み込まれる。

  License: MIT License
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
*/

        const ITEM_DOWNLOAD = 1;
        const ITEM_WEBTOOL  = 2;

        // Item of Windows
        const item_windows = [
            "Windows",
            6,
//            ITEM_WEBTOOL, "Coda Prototype version 0.00", "./index.html", "",
//                          "多機能音楽プレイヤー",

            ITEM_WEBTOOL, "NViewer version 0.20",
                          "https://github.com/shimase68000/nviewer/",
                          "2026-12-02T20:20:00",
                          "フレームレス画像ビューア",
                          "https://github.com/shimase68000/nviewer/releases/download/v0.20/nviewer-0.20.zip"

//            ITEM_WEBTOOL, "VMixer Prototype version 0.00", "./index.html", "",
//                          "Volume Controller",

//            ITEM_WEBTOOL, "MTimer Prototype version 0.00", "./index.html", "",
//                          "Automatic Night Light",

//            ITEM_WEBTOOL, "XPad Prototype version 0.00", "./index.html", "",
//                          "Pad Player",

//            ITEM_WEBTOOL, "XSeq Prototype version 0.00", "./index.html", "",
//                          "Sequencer",
        ];

        // Item of X68000
        const item_x68000 = [
            "X680x0",
            6,
            ITEM_WEBTOOL, "OPM Tone Editor 'Ｎ' version 1.23",
                          "https://github.com/shimase68000/opm-tone-editor-n/",
                          "2026-11-16T21:15:00",
                          "２ファイル・２音色データを並行して編集可能な OPM 音色エディタ",
                          "https://github.com/shimase68000/opm-tone-editor-n/releases/download/v1.23/OE123.LZH",

            ITEM_WEBTOOL, "scalekey version 1.11",
                          "https://github.com/shimase68000/scalekey/",
                          "2026-08-26T22:30:00",
                          "常駐型の OPM 演奏モジュール（OPM Tone Editor と組み合わせて使用します）",
                          "https://github.com/shimase68000/scalekey/releases/download/v1.11/SK111.LZH",

            ITEM_WEBTOOL, "OED File Viewer Prototype version 0.01",
                          "./index.html",
                          "2025-08-01T12:00:00",
                          "OPM Tone Editor で作成した OED ファイルのヘッダ情報を表示するビューア",
                          "https://shimase68000.github.io/OEDV001.LZH",

            ITEM_WEBTOOL, "FDFORMAT2 version 1.00",
                          "https://github.com/shimase68000/fdformat2/",
                          "2026-09-18T16:20:00",
                          "４ドライブ並行処理型の 2HD フロッピーディスクフォーマッタ",
                          "https://github.com/shimase68000/fdformat2/releases/download/v1.00/FDF2V100.LZH"
        ];

        // Item of Specification
        const item_spec = [
            "Specifications",
            5,
            ITEM_WEBTOOL, "OED File Format Specification OED000 version 1.01", "https://github.com/shimase68000/oed-format", "2026-03-26T14:36:00",
                          "FM 音源の音色データライブラリ（OED ファイル）のフォーマット仕様",

            ITEM_WEBTOOL, "OTG (OED Operator Topology Glyph) Syntax Specification draft version 0.03", "https://github.com/shimase68000/otg", "2026-11-19T13:00:00",
                          "FM 音源のオペレータ接続構造（アルゴリズム）を ASCII 文字列で記述する DSL の文法仕様"
        ];

        // Item of 艦これ
        const item_kancolle = [
            "艦これ",
            5,
            ITEM_WEBTOOL, "2026梅雨イベント てるてる坊主計算", "./kc_tuyu2026", "2026-09-23T15:55:00",
                          "2026年梅雨イベントのてるてる坊主数計算ツール（開催期間：2026-05-29～2026-06-26）",

            ITEM_WEBTOOL, "2026節分イベント 豆計算", "./kc_setubun2026", "2026-09-25T14:00:00",
                          "2026年節分イベントの豆数計算ツール（開催期間：2026-01-28～2026-02-13）",

            ITEM_WEBTOOL, "2025梅雨イベント てるてる坊主計算", "./kc_tuyu2025", "2025-07-02T19:00:00",
                          "2025年梅雨イベントのてるてる坊主数計算ツール（開催期間：2025-05-30～2025-06-27）",

            ITEM_WEBTOOL, "2025節分イベント 豆計算", "./kc_setubun2025", "2026-09-25T14:00:00",
                          "2025年節分イベントの豆数計算ツール（開催期間：2025-01-28～2025-02-28）"
        ];

        const items = [ item_windows, item_x68000, item_spec, item_kancolle ];
        const STR_FOOTER = `Copyright &copy; 2025-2026 UG.<br>This software is released under the MIT License.`;
