BOOKKEEPING JAM — CITY EMPIRE Ver.5.0
全ファイル完全版（差分ではありません）

【起動】
・ZIPを解凍し、index.html をPCブラウザーで開く。
・GitHub Pagesの場合：ZIPの中身を公開フォルダにアップロード。
  index.html、sw.js、manifest.json、icon-192.png、icon-512.png が公開フォルダ直下に必要。
  Play.htmlは直接起動用の同一ゲーム。個別JS、CSS、画像、フレーム、再ビルド用ソースも収録。
・iPhone/iPadはGitHub PagesのHTTPS公開URLをSafariで開くことを推奨。
・画像96素材はHTML内に埋込。外部画像URLやCDN不要。
  音声は端末の日本語音声合成（端末依存）。
・旧版の会社を引き継ぐ場合は旧版の設定からJSONでバックアップ。
  Ver.5.0の統合キャンペーンは新規会社で開始する方式。旧単科コースのバックアップは手動読込可能。
  新しいセーブキー・キャッシュ名を採用しました。

【遊び方】
最初のモードは「2期24か月・商工統合キャンペーン」を推奨。
4月〜3月を2期分経営し、6日目に第2期決算、7日目に総合模試。
詳しい仕様・学習上の制約は README_遊び方.txt を参照。

【開発】
python3 build.py で自己完結型の index.html を再ビルドできます。
node test_campaign.cjs で会計・数量整合と価格/広告効果の通しテスト。
GitHub上のファイルは一切変更していません。
