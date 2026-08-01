"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QUOTE_STATUS_OPTIONS } from "@/lib/constants/cities";
import { updateQuoteStatus } from "@/lib/actions/admin-quotes";
import type { QuoteStatus } from "@/types/database";

export function QuoteStatusSelect({
  id,
  status,
}: {
  id: string;
  status: QuoteStatus;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <Select
      value={status}
      disabled={pending}
      onValueChange={(value) => {
        startTransition(async () => {
          const result = await updateQuoteStatus(id, value as QuoteStatus);
          if (!result.success) toast.error(result.message);
          else toast.success(result.message);
        });
      }}
    >
      <SelectTrigger className="h-9 w-[140px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {QUOTE_STATUS_OPTIONS.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
