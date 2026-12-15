# 「どんなプリント？」欄 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 一言の説明から、プリントの種類・単元・難しさ・量を自動で設定する欄を足す。
**Architecture:** 純粋な読み取り関数 `PrintIntent.parse` と、既存の部品を動かす `PrintIntent.apply`。index.html には build.py でマーカー間に差し込む。
**Tech Stack:** 素のJS（ES2019程度、iPhone Safari）、Python3 build、node テスト、playwright 動作確認。
**Spec:** docs/superpowers/specs/2026-12-16-print-intent-design.md

## Global Constraints
- 画面上の勉強機能（タイマー・自己採点）は足さない。外部AIは使わない。
- 既存の層は書き換えない（差し込みはマーカー間のみ）。押す所は44px以上。
- 難易度名は 基礎／標準／発展（内部値 easy/medium/hard）。

## Review Focus
- 単元が読めない文（「明日の宿題」）→ 何も変えず「単元が読み取れませんでした」と出す。
- 全角数字・全角スペース・「中３」「三年」→ 半角と同じに読む。
- 「比例式」が「比例」と誤読されない（長い言い回しを先に）。
- 生徒ごとタブを開いているときに欄を使う → 単元プリント/都立タブへ移る。
- 範囲外の量（5枚、500問）→ 上限に丸めて知らせる。

### Task 1: 読み取り（parse）
**Files:** Create `src/intent/intent.js`, Test `src/intent/test-intent.js`
**Interfaces:** Produces `PrintIntent.parse(text:string, units:{id,grade,label,topic}[], scopes:{[unit]:[id,label][]}) -> {entry:'unit'|'toritsu'|null, mode, unit, skill, diff, qty, preset, tkMode, tkGrade, tkN, notes:string[], summary:string}`
- [ ] テスト: 例文20件（中1 正負の数 苦手→standard/positive_negative/easy、中3 都立前の総復習→toritsu/mock、中2 都立 大問1 5回分→book/2/5、中2 連立 テスト前→review、中1 比例式→equation+scope 比例式、中3 計算まとめ→mixed j3_calc、中2 連立方程式の文章題→t2_simword、明日の宿題→note）
- [ ] 実装して node で全件合格 → commit
### Task 2: 画面（apply・欄・例ボタン）と組み込み
**Files:** Create `src/intent/intent.css`, `src/intent/build.py`; Modify `index.html`(マーカー間), `sw.js`(キャッシュ版)
- [ ] playwright で例ボタン→「この内容にする」→設定値と作成結果（単元名・難易度・問題数）を確認、PDF名も確認 → commit
### Task 3: main と合わせて公開
- [ ] もう一つの作業の完了を確認、main を取り込み、再ビルド・再テスト、検算テスト（src/steps）合格、push、公開ページで確認
