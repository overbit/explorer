import { type RpcMemo, toMemoDisplayText } from '@entities/transaction-data';

import { previewMemos } from '../lib/preview-memos';
import { MemoCell } from './MemoCell';

export function MemoPreview({ memo, compact = false }: { memo: RpcMemo; compact?: boolean }) {
    if (memo.type === 'notUtf8') return <MemoNotUtf8 />;
    if (compact) return <MemoCell memo={memo.text} parsed />;
    const text = toMemoDisplayText(memo.text);
    return (
        <span className="line-clamp-2 min-w-0 break-words" title={text}>
            {text}
        </span>
    );
}

export function MemoColumn({ memos }: { memos: RpcMemo[] }) {
    const { visible, hiddenCount } = previewMemos(memos);
    return (
        <div className="flex min-w-0 flex-col gap-1 text-sm">
            {memos.length === 0 && '---'}
            {visible.map((memo, index) => (
                // Duplicate memo texts are valid, so the index identifies each entry.
                <MemoPreview key={index} memo={memo} compact />
            ))}
            {hiddenCount > 0 && <HiddenMemoCount count={hiddenCount} />}
        </div>
    );
}

export function MemoNotUtf8() {
    return <span className="italic text-outer-space-300">not UTF-8</span>;
}

export function HiddenMemoCount({ count }: { count: number }) {
    return <span className="italic text-outer-space-300">+{count} more</span>;
}
