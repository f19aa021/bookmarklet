# bookmarklet

```python3 format_bookmarklet.py bookmarklet_<bookmarklet_name>.js```

ouput: bookmarklet_<bookmarklet_name>_format.js

インデント済みのブックマークレット処理用のjavascriptファイルをpythonの引数に指定することで、
ブックマークレット用に、改行とタブ、コメント文が削除されたフォーマットファイルを生成する。

もし、既にフォーマットファイルが存在しているのなら上書きされる。

フォーマットファイルの全文をコピーし、ブックマークに登録することで、ブックマークレットとして使用可能。
