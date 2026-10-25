import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import {
  fetchInvoices,
  fetchUnbilled,
  generateInvoice as apiGenerate,
  updateInvoiceStatus as apiUpdateStatus,
  voidInvoice as apiVoid,
  deleteInvoice as apiDelete,
  sendInvoice as apiSend,
  type ClientInvoice,
  type InvoiceStatus,
  type UnbilledPreview,
} from '@/lib/api/invoices/invoicesApi';

const isoDate = (date: Date) => date.toISOString().split('T')[0];

const defaultRange = () => {
  const now = new Date();
  return {
    from: isoDate(new Date(now.getFullYear(), now.getMonth(), 1)),
    to: isoDate(now),
  };
};

export const useInvoices = () => {
  const [invoices, setInvoices] = useState<ClientInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<UnbilledPreview | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [defaults] = useState(defaultRange);

  const load = async () => {
    try {
      setLoading(true);
      setInvoices(await fetchInvoices());
    } catch {
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };

  const loadPreview = async (client: string, from: string, to: string) => {
    try {
      setPreviewLoading(true);
      const result = await fetchUnbilled(client || undefined, from, to);
      setPreview(result);
      return result;
    } finally {
      setPreviewLoading(false);
    }
  };

  const generate = async (client: string, from: string, to: string, notes?: string) => {
    const created = await apiGenerate({ clientName: client, from, to, notes });
    toast.success(`Created ${created.number}`);
    setPreview(null);
    await load();
    return created;
  };

  const setStatus = async (id: number, status: InvoiceStatus) => {
    await apiUpdateStatus(id, status);
    toast.success(`Marked as ${status}`);
    await load();
  };

  const send = async (id: number, email: string, message?: string) => {
    await apiSend(id, email, message);
    toast.success(`Invoice sent to ${email}`);
    await load();
  };

  const cancel = async (id: number) => {
    await apiVoid(id);
    toast.success('Invoice voided, its hours are unbilled again');
    await load();
  };

  const remove = async (id: number) => {
    await apiDelete(id);
    toast.success('Invoice deleted');
    await load();
  };

  useEffect(() => {
    load();
  }, []);

  return {
    invoices,
    loading,
    preview,
    previewLoading,
    defaults,
    loadPreview,
    generate,
    setStatus,
    send,
    cancel,
    remove,
  };
};
