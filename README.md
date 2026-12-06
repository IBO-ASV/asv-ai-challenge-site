# IBO ASV AI Challenge サイト

無人水上艇の自律航行競技「ASV AI Challenge」の公開ガイドです。競技種目、参加手順、操船コードの調整例、標準艇の航跡を掲載しています。競技用シミュレータや提出システムの本体は、このリポジトリには含まれません。

公開サイト: https://ibo-asv.github.io/asv-ai-challenge-site/

## ローカルで見る

HTML、CSS、JavaScript だけの静的サイトです。ビルドや依存パッケージのインストールは不要です。`index.html` をブラウザで開くか、ローカルサーバーを起動してください。

```sh
python3 -m http.server 8000
```

サーバーを使う場合は `http://localhost:8000/` にアクセスします。

## ページ構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | 競技種目、標準艇の航跡と採点例 |
| `setup.html` | 参加環境の構築 |
| `practice.html` | 定点保持の初回実行 |
| `policy.html` | 操船コードの作成と種目別の調整例 |
| `algorithms.html` | 操船アルゴリズムの変更範囲 |
| `nav2/index.html` | はじめての Nav2 ベースの航行 |
| `submit.html` | コード提出と結果確認の手順 |
| `asv.html` | 水上艇の操船と大会開催準備の解説 |

表示は `style.css`、トップページの航跡と採点例は `demo.js` と `viewer.js` が担当します。参加者向けの実際の環境構築手順は [環境構築ページ](setup.html) を参照してください。

左メニューは全ページ共通の `sidebar.js` で管理します。サイトや競技のリンクはこのファイルに追加し、ページ内目次は本文の `h2` から自動生成します。
