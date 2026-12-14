'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import EnquiryForm from '@/components/forms/EnquiryForm';

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialType = searchParams.get('type') ?? undefined;
  const initialTopic = searchParams.get('topic') ?? undefined;

  function handleClearContext() {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete('topic');
    const query = nextParams.toString();
    router.replace(query ? `/contact?${query}` : '/contact', { scroll: false });
  }

  return (
    <EnquiryForm
      initialType={initialType}
      initialTopic={initialTopic}
      onClearContext={handleClearContext}
    />
  );
}
