import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  uploadReceipt,
  type Expense,
  type ExpenseInput,
} from '@/lib/api/expenses/expensesApi';
import { fetchAttachmentDownloadUrl } from '@/lib/api/attachments/attachmentsApi';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      setExpenses(await fetchExpenses());
    } catch {
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  const add = async (input: ExpenseInput, receipt?: File) => {
    const created = await createExpense(input);
    if (receipt) {
      await uploadReceipt(created.id, receipt).catch(err => toast.error(err.message));
    }
    toast.success('Expense added');
    await load();
  };

  const toggleBillable = async (expense: Expense) => {
    await updateExpense(expense.id, { ...expense, billable: !expense.billable });
    await load();
  };

  const attachReceipt = async (id: number, file: File) => {
    try {
      await uploadReceipt(id, file);
      toast.success('Receipt saved');
      await load();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const openReceipt = async (attachmentId: number) => {
    window.open(await fetchAttachmentDownloadUrl(attachmentId), '_blank');
  };

  const remove = async (id: number) => {
    await deleteExpense(id);
    toast.success('Expense deleted');
    await load();
  };

  useEffect(() => {
    load();
  }, []);

  return { expenses, loading, add, toggleBillable, attachReceipt, openReceipt, remove };
};
