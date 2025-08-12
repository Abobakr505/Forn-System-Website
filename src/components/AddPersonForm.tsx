import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Person } from './types';

interface AddPersonFormProps {
  onAddPerson: (person: Omit<Person, 'id' | 'createdAt' | 'user_id' | 'monthlyFlourStats'>) => void;
  onCancel: () => void;
}

const AddPersonForm = ({ onAddPerson, onCancel }: AddPersonFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    familyMembers: 1,
    breadAllocation: 0,
    flourAllocation: 0,
    lastPayment: '',
    lastPaymentAmount: 0,
    debtAmount: 0,
    notes: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال اسم الزبون',
        variant: 'destructive',
      });
      return;
    }

    if (formData.familyMembers < 1) {
      toast({
        title: 'خطأ',
        description: 'عدد أفراد البطاقة يجب أن يكون أكبر من صفر',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      await onAddPerson({
        name: formData.name,
        phone: formData.phone,
        notes: formData.notes,
        familyMembers: formData.familyMembers,
        debtAmount: formData.debtAmount,
        breadAllocation: formData.breadAllocation,
        flourAllocation: formData.flourAllocation,
        lastPayment: formData.lastPayment || null,
        lastPaymentAmount: formData.lastPaymentAmount,
      });
      setFormData({
        name: '',
        phone: '',
        familyMembers: 1,
        breadAllocation: 0,
        flourAllocation: 0,
        lastPayment: '',
        lastPaymentAmount: 0,
        debtAmount: 0,
        notes: '',
      });
    } catch (error) {
      toast({
        title: 'خطأ',
        description: 'فشل في إضافة الزبون',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="animate-slide-up shadow-lg border-amber-200">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-t-lg">
        <CardTitle className="text-xl font-bold text-amber-800 flex items-center gap-2">
          <span>👤</span>
          إضافة زبون جديد
        </CardTitle>
        <CardDescription className="text-amber-600">
          أدخل بيانات الزبون الجديد
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-amber-700 font-medium">
                اسم الزبون *
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="أدخل اسم الزبون"
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-amber-700 font-medium">
                رقم الهاتف
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="أدخل رقم الهاتف"
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="familyMembers" className="text-amber-700 font-medium">
                عدد أفراد البطاقة *
              </Label>
              <Input
                id="familyMembers"
                type="number"
                value={formData.familyMembers}
                onChange={(e) => handleInputChange('familyMembers', parseInt(e.target.value))}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="breadAllocation" className="text-amber-700 font-medium">
                تقسيمة العيش
              </Label>
              <Input
                id="breadAllocation"
                type="number"
                value={formData.breadAllocation}
                onChange={(e) => handleInputChange('breadAllocation', parseInt(e.target.value))}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="flourAllocation" className="text-amber-700 font-medium">
                تقسيمة الدقيق
              </Label>
              <Input
                id="flourAllocation"
                type="number"
                value={formData.flourAllocation}
                onChange={(e) => handleInputChange('flourAllocation', parseInt(e.target.value))}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="lastPayment" className="text-amber-700 font-medium">
                تاريخ آخر دفعة
              </Label>
              <Input
                id="lastPayment"
                type="date"
                value={formData.lastPayment}
                onChange={(e) => handleInputChange('lastPayment', e.target.value)}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastPaymentAmount" className="text-amber-700 font-medium">
                مبلغ آخر دفعة (جنيه)
              </Label>
              <Input
                id="lastPaymentAmount"
                type="number"
                step="0.01"
                value={formData.lastPaymentAmount}
                onChange={(e) => handleInputChange('lastPaymentAmount', parseFloat(e.target.value))}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="debtAmount" className="text-amber-700 font-medium">
              المبلغ المدان (جنيه)
            </Label>
            <Input
              id="debtAmount"
              type="number"
              step="0.01"
              value={formData.debtAmount}
              onChange={(e) => handleInputChange('debtAmount', parseFloat(e.target.value))}
              className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-amber-700 font-medium">
              ملاحظات
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="أدخل أي ملاحظات إضافية"
              className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
              disabled={isLoading}
              rows={3}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium transition-all duration-200 transform hover:scale-105"
              disabled={isLoading}
            >
              {isLoading ? 'جاري الحفظ...' : 'حفظ'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
              disabled={isLoading}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddPersonForm;