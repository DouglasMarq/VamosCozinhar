'use client';

import { Pagination } from 'antd';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface Props {
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export default function BuscaPagination({
  page,
  pageSize,
  totalElements,
  totalPages,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  if (totalPages <= 1) return null;

  return (
    <div className="mt-8 flex justify-center">
      <Pagination
        current={page + 1}
        total={totalElements}
        pageSize={pageSize}
        showSizeChanger={false}
        onChange={p => {
          const sp = new URLSearchParams(params.toString());
          sp.set('page', String(p - 1));
          router.push(`${pathname}?${sp.toString()}`);
        }}
      />
    </div>
  );
}
