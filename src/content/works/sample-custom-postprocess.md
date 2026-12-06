---
title: "UE5 カスタムポストプロセス・プラグイン（サンプル）"
summary: "SceneViewExtension と Global Shader で、描画パイプラインに独自パスを追加。"
date: 2026-12-06
tags: ["UE5", "C++", "HLSL", "RDG"]
category: graphics
# thumbnail: "/media/custom-postprocess.gif"
# youtube: "動画ID"
# github: "https://github.com/your-name/repo"
featured: true
draft: true   # 公開するときは false に
---

> これはテンプレートです。この構成のまま中身を書き換えてください。

## 課題

アーティストが求める〇〇の表現が、標準のポストプロセスマテリアルでは実現できない／負荷が高い。

## 解決

- `FSceneViewExtensionBase` を継承し、ポストプロセスの〇〇の後に独自パスを挿入
- Global Shader（`.usf`）を RDG で実行
- パラメータはエディタの専用パネルから調整可能に

```cpp
// 要点だけ抜粋して載せる（全文は GitHub へ）
void FMyViewExtension::PrePostProcessPass_RenderThread(FRDGBuilder& GraphBuilder, const FSceneView& View, const FPostProcessingInputs& Inputs)
{
    // ...
}
```

## 結果

| | マテリアル版 | 独自パス版 |
|---|---|---|
| GPU 時間 | 0.00 ms | 0.00 ms |
| 調整のしやすさ | ー | ー |

計測：RenderDoc / Unreal Insights、解像度・環境を明記する。

## 学んだこと

次に改善したい点や、苦労した点を2〜3行で。
