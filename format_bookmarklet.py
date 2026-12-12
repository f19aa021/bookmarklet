import sys, re

input_file_name = sys.argv[1]
output_file_name = input_file_name.replace('.js', '_format.js')

input_data = ''
output_data = ''

pattern_oneline_comment = r'\t*//' # 一行コメントを削除する正規表現パターン
pattern_tab = r'^ +' # 無駄な頭の空白タブを削除する正規表現パターン

with open(input_file_name, mode='r', encoding='UTF-8') as f:

    # ファイルの内容を読み込み、各行の末尾の空白を削除
    input_data = [s.rstrip() for s in f.readlines()]
    
    for i in range(len(input_data)):
        # 空の行はスキップ
        if input_data[i] != '':
            # 一行コメントの行はスキップ
            if not re.search(pattern_oneline_comment, input_data[i]):
                # 無駄な頭の空白タブを削除
                output_data += re.sub(pattern_tab, '', input_data[i])

with open(output_file_name, mode='w') as f:
    f.write(output_data)