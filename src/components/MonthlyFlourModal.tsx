import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Person } from './AddPersonForm';
import { Plus, Minus } from 'lucide-react';
import { debounce } from 'lodash';

interface MonthlyFlourModalProps {
  person: Person | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePerson: (updatedPerson: Person) => void;
}

const MonthlyFlourModal = ({ person, isOpen, onClose, onUpdatePerson }: MonthlyFlourModalProps) => {
  const expectedAmount = person ? person.flourAllocation * 10 : 0;
  const [flourAmount, setFlourAmount] = useState(expectedAmount);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getCurrentMonthInArabic = () => {
    const now = new Date();
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${arabicMonths[now.getMonth()]} ${now.getFullYear()}`;
  };

  const formatDateToArabic = (dateString: string) => {
    if (!dateString) return 'غير محدد';
    const date = new Date(dateString);
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${date.getDate()} ${arabicMonths[date.getMonth()]} ${date.getFullYear()}`;
  };

  // Debounced input handler to improve performance
  const debouncedSetFlourAmount = useCallback(
    debounce((value: number) => {
      setFlourAmount(value);
    }, 300),
    []
  );

  // Reset flourAmount when person or isOpen changes
  useEffect(() => {
    if (isOpen && person) {
      setFlourAmount(person.flourAllocation * 10);
    }
  }, [isOpen, person]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!person) return;

    if (flourAmount <= 0) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال كمية دقيق صحيحة (أكبر من 0)",
        variant: "destructive"
      });
      return;
    }

    const currentMonth = getCurrentMonthInArabic();
    const currentDate = new Date().toISOString(); // Store current date in ISO format
    const existingStats = person.monthlyFlourStats || [];
    const existingStatIndex = existingStats.findIndex(stat => stat.month === currentMonth);
    const currentMonthFlour = existingStatIndex >= 0 ? existingStats[existingStatIndex].totalFlour : 0;
    const totalFlourThisMonth = currentMonthFlour + flourAmount;

    // Warn if total flour exceeds 150% of expected amount
    if (totalFlourThisMonth > expectedAmount * 1.5) {
      const confirm = window.confirm(
        `تحذير: الكمية الإجمالية (${totalFlourThisMonth} كيلو) تتجاوز 150% من المطلوب (${expectedAmount} كيلو). هل تريد المتابعة؟`
      );
      if (!confirm) return;
    }

    setIsLoading(true);

    setTimeout(() => {
      let updatedStats;
      if (existingStatIndex >= 0) {
        updatedStats = [...existingStats];
        updatedStats[existingStatIndex] = { 
          month: currentMonth, 
          totalFlour: totalFlourThisMonth,
          receiptDate: currentDate // Update receipt date
        };
      } else {
        updatedStats = [...existingStats, { 
          month: currentMonth, 
          totalFlour: flourAmount,
          receiptDate: currentDate // Set receipt date
        }];
      }

      const updatedPerson: Person = {
        ...person,
        monthlyFlourStats: updatedStats
      };

      onUpdatePerson(updatedPerson);
      
      toast({
        title: "تم بنجاح",
        description: existingStatIndex >= 0
          ? `تم تحديث كمية الدقيق لـ ${person.name} إلى ${totalFlourThisMonth} كيلو لشهر ${currentMonth} بتاريخ ${formatDateToArabic(currentDate)}`
          : `تم تسجيل ${flourAmount} كيلو دقيق لـ ${person.name} لشهر ${currentMonth} بتاريخ ${formatDateToArabic(currentDate)}`,
      });

      setFlourAmount(expectedAmount);
      setIsLoading(false);
      onClose();
    }, 500);
  };

  const handleIncrement = () => {
    setFlourAmount(prev => prev + 0.5);
  };

  const handleDecrement = () => {
    setFlourAmount(prev => Math.max(0, prev - 0.5));
  };

  if (!person) return null;

  const currentMonth = getCurrentMonthInArabic();
  const currentMonthStat = person.monthlyFlourStats?.find(stat => stat.month === currentMonth);
  const currentMonthFlour = currentMonthStat?.totalFlour || 0;
  const lastReceiptDate = currentMonthStat?.receiptDate;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-amber-800 flex items-center gap-2">
            <span>📊</span>
            تسجيل استلام الدقيق
          </DialogTitle>
          <DialogDescription className="text-amber-600">
            {person.name} - {currentMonth}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-amber-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-amber-700">عدد الأفراد:</span>
              <span className="font-medium">{person.familyMembers}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-amber-700">تقسيمة الدقيق:</span>
              <span className="font-medium">{person.flourAllocation}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-amber-700">المطلوب شهرياً:</span>
              <span className="font-medium">{expectedAmount} كيلو</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-amber-700">المسجل هذا الشهر:</span>
              <span className="font-medium">{currentMonthFlour} كيلو</span>
            </div>
            {lastReceiptDate && (
              <div className="flex justify-between text-sm">
                <span className="text-amber-700">تاريخ آخر استلام:</span>
                <span className="font-medium">{formatDateToArabic(lastReceiptDate)}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="flourAmount" className="text-amber-700 font-medium">
              كمية الدقيق المستلمة (كيلو)
            </Label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleDecrement}
                className="border-amber-300 text-amber-700 hover:bg-amber-50"
                disabled={isLoading || flourAmount <= 0}
              >
                <Minus size={16} />
              </Button>
              <Input
                id="flourAmount"
                type="number"
                step="0.5"
                value={flourAmount}
                onChange={(e) => debouncedSetFlourAmount(parseFloat(e.target.value) || 0)}
                placeholder={`المطلوب: ${expectedAmount} كيلو`}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
                required
              />
             

 <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleIncrement}
                className="border-amber-300 text-amber-700 hover:bg-amber-50"
                disabled={isLoading}
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              type="submit" 
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium"
              disabled={isLoading}
            >
              {isLoading ? 'جاري التسجيل...' : 'تسجيل'}
            </Button>
            <Button 
              type="button" 
              variant="outline"
              onClick={onClose}
              className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
              disabled={isLoading}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MonthlyFlourModal;