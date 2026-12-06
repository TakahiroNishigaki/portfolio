---
title: "シェーディングモデル比較：Lambert / Phong / GGX（サンプル）"
summary: "拡散反射と鏡面反射のモデルを UE の Custom ノードで実装し、見た目の違いを比較。"
date: 2026-12-06
tags: ["Shader", "HLSL", "BRDF"]
source: "CG-ARTS『コンピュータグラフィックス［改訂新版］』 第〇章"
# thumbnail: "/media/shading-models.gif"
draft: true   # 公開するときは false に
---

> 1章読んだら1本書く、の型です。要点3行 + 実装 + 結果画像 だけで十分。

## 要点（3行）

1. Lambert：拡散反射は法線とライト方向の内積に比例する
2. Phong：視線と反射ベクトルの角度でハイライトを近似する
3. GGX：マイクロファセット理論に基づき、粗さで自然なハイライトの広がりを表現できる

## 実装

```hlsl
// UE マテリアル Custom ノード
float NdotL = saturate(dot(N, L));
return BaseColor * NdotL;
```

## 結果

（比較画像・GIF を `public/media/` に置いて貼る）

![比較](/media/shading-models.gif)

## 気づき

本で読んだ式と、実装して見た結果のギャップを1〜2行で。
