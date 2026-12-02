// 步驟 2 需求表（兩種模式）的版面守門：姓名要完整顯示，不可退回「刪節號＋被固定寬選項欄擠掉」。
// 這裡只檢查樣式規則還在；實際寬度要用瀏覽器量。
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('需求表的姓名放不下時換行，不用刪節號', () => {
    const rules = [...html.matchAll(/\.t-name \{([^}]*)\}/g)].map(m => m[1]);
    assert.ok(rules.length, '找不到 .t-name 規則');
    rules.forEach(body => assert.doesNotMatch(body, /nowrap|ellipsis|overflow:\s*hidden/));
    assert.match(rules.join(' '), /overflow-wrap:\s*anywhere/);
});

test('桌機右側欄：星期另起整列，姓名欄不被 250px 選項欄擠掉', () => {
    assert.match(html, /\.student-table\.m-att tr \{ grid-template-columns: 30px minmax\(0, 1fr\) 86px 86px; \}/);
    assert.match(html, /\.student-table\.m-att tbody \.ro-att \.ro-days \{ grid-column: 1 \/ -1;/);
});
