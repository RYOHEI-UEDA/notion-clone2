import { expect, test } from 'vitest';
import { Note } from './note.entity';

test('createdAtの文字列がDateに変換される', () => {
  // 1. 準備と実行：文字列の日時を渡して、ノートを作る
  const note = new Note({
    id: 1,
    userId: 'user-1',
    createdAt: '2026-12-25T00:00:00.000Z' as unknown as Date,
  });

  // 2. 確認：Dateに変わっているか
  expect(note.createdAt).toBeInstanceOf(Date);
});
