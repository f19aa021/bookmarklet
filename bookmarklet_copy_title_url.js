javascript: (function() {

    // textareaを生成(クリップボードコピーがnavigatorからだと動かないことがあるため)
    const elTextarea = document.createElement('textarea');
    elTextarea.value = `${document.title}\n${location.href}\n`;
    document.body.append(elTextarea);
    elTextarea.select();
    document.execCommand('copy');
    elTextarea.remove();
    
    // 通知ボックスの出現時間
    const appearTime = 3000;
    // 表示される前のウェイト時間
    const waitTimeBeforeAppearing = 100;
    // styleタグを生成しスタイルを適用
    const elStyle = document.createElement('style');
    elStyle.innerHTML=`
        :root {
            --color-msg: #0d0d0d;
            --color-boxbg: #e3e3e3;
            --value-box-shadow: 1px 1px, 5px, rgba(104, 104, 104, 0.8);
        }
        *,*::before, after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        #notice-box {
            font-family: sans-serif;
            color: var(--color-msg);
            height: 40px;
            width: 40px;
            background-color: var(--color-boxbg);
            border-radius: 40px; box-shadow: var(--value-box-shadow);
            position: absolute;
            top: 10px;
            left: calc(50% - 20px);
            text-align: center;
            transform: translateY(-50px);
            z-index: 100;
        }
        @keyframes kf-notice-box {
            25% {
                width: 40px;
                left: calc(50% - 20px);
                transform: translateY(0);
            }
            50% {
                width: 140px;
                left: calc(50% - 70px);
            }
            65% {
                width: 140px;
                left: calc(50% - 70px);
            }
            80% {
                width: 40px;
                left: calc(50% - 20px);
                transform: translateY(0);
            }
        }
        #notice-box.open {
            animation: kf-notice-box ${appearTime / 1000}s ease;
        }
        #notice-box-msg {
            font-size: 14px;
            font-weight: bold;
            margin: 10px 20px 10px 20px;
            opacity: 0; overflow: hidden;
        }
        #notice-box.open #notice-box-msg {
            animation: kf-notice-box-msg ${appearTime / 1000}s ease;
        }
        @keyframes kf-notice-box-msg {
            25% {
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
            65% {
                opacity: 1;
            }
            80% {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(elStyle);
    
    // 通知ボックスを生成
    const elNoticeBox = document.createElement('div');
    elNoticeBox.setAttribute('id', 'notice-box');

    //通知本文を生成
    const elNoticeBoxMsg = document.createElement('div');
    elNoticeBoxMsg.setAttribute('id', 'notice-box-msg');
    elNoticeBoxMsg.innerText = 'copied';
    elNoticeBox.appendChild(elNoticeBoxMsg);
    document.body.appendChild(elNoticeBox);

    // 通知ボックスを表示
    setTimeout(function() {
        elNoticeBox.classList.toggle('open');
    }, waitTimeBeforeAppearing);
    
    // 表示時間と、表示前のウェイト時間経過したら通知ボックスを削除
    setTimeout(function() {
        elStyle.remove();
        elNoticeBox.remove();
    }, (appearTime + waitTimeBeforeAppearing));

})();