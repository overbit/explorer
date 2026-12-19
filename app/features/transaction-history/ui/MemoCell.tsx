'use client';

import { Tooltip, TooltipContent, TooltipTrigger } from '@components/shared/ui/tooltip';
import { toMemoDisplayText } from '@entities/transaction-data';

import { CopyButton } from '@/app/shared/ui/CopyButton';

const MEMO_TRUNCATE_LENGTH = 25;

export function MemoCell({ memo, parsed = false }: { memo: string; parsed?: boolean }) {
    // Parsed entries have already had their RPC byte-length prefixes removed.
    const cleanMemo = toMemoDisplayText(parsed ? memo : stripMemoLengthPrefixes(memo));
    const isTruncated = cleanMemo.length > MEMO_TRUNCATE_LENGTH;
    const displayText = isTruncated ? `${cleanMemo.slice(0, MEMO_TRUNCATE_LENGTH)}...` : cleanMemo;

    return (
        <span className="inline-flex min-w-0 items-center gap-1">
            <CopyButton value={cleanMemo} noun="memo" variant="ghost" size="icon" className="!h-5 !w-5 shrink-0" />
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className={isTruncated ? 'min-w-0 cursor-pointer break-all' : 'min-w-0 break-all'}>
                        {displayText}
                    </span>
                </TooltipTrigger>
                {isTruncated && (
                    <TooltipContent className="max-w-80">
                        <span className="break-all">{cleanMemo}</span>
                    </TooltipContent>
                )}
            </Tooltip>
        </span>
    );
}

function stripMemoLengthPrefixes(memo: string) {
    // RPC memo strings may repeat `[<byte length>]` prefixes when multiple memo instructions are present.
    // eslint-disable-next-line no-restricted-syntax -- the prefix format is numeric and may occur more than once
    return memo.replace(/\[\d+\]\s*/g, '').trim();
}
