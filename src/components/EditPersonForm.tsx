import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Person } from './types';

interface EditPersonFormProps {
  person: Person;
  onUpdatePerson: (updatedPerson: Person) => void;
  onCancel: () => void;
}

const EditPersonForm = ({ person, onUpdatePerson, onCancel }: EditPersonFormProps) => {
  const [formData, setFormData] = useState({
    name: person.name,
    phone: person.phone,
    familyMembers: person.familyMembers,
    breadAllocation: person.breadAllocation,
    flourAllocation: person.flourAllocation,
    lastPayment: person.lastPayment || '',
    lastPaymentAmount: person.lastPaymentAmount,
    debtAmount: person.debtAmount,
    notes: person.notes,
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
      const updatedPerson: Person = {
        ...person,
        name: formData.name,
        phone: formData.phone,
        notes: formData.notes,
        familyMembers: formData.familyMembers,
        debtAmount: formData.debtAmount,
        breadAllocation: formData.breadAllocation,
        flourAllocation: formData.flourAllocation,
        lastPayment: formData.lastPayment || null,
        lastPaymentAmount: formData.lastPaymentAmount,
      };
      await onUpdatePerson(updatedPerson);
    } catch (error) {
      toast({
        title: 'خطأ',
        description: 'فشل في تحديث بيانات الزبون',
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
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
        <CardTitle className="text-xl font-bold text-blue-800 flex items-center gap-2">
          <span>✏️</span>
          تعديل بيانات الزبون
        </CardTitle>
        <CardDescription className="text-blue-600">
          قم بتحديث المعلومات حسب الحاجة
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name" className="text-amber-700 font-medium">
                اسم الزبون *
              </Label>
              <Input
                id="edit-name"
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
              <Label htmlFor="edit-phone" className="text-amber-700 font-medium">
                رقم الهاتف
              </Label>
              <Input
                id="edit-phone"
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
              <Label htmlFor="edit-familyMembers" className="text-amber-700 font-medium">
                عدد أفراد البطاقة *
              </Label>
              <Input
                id="edit-familyMembers"
                type="number"
                value={formData.familyMembers}
                onChange={(e) => handleInputChange('familyMembers', parseInt(e.target.value) )}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-breadAllocation" className="text-amber-700 font-medium">
                تقسيمة العيش
              </Label>
              <Input
                id="edit-breadAllocation"
                type="number"
                min="0"
                value={formData.breadAllocation}
                onChange={(e) => handleInputChange('breadAllocation', parseInt(e.target.value) )}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-flourAllocation" className="text-amber-700 font-medium">
                تقسيمة الدقيق
              </Label>
              <Input
                id="edit-flourAllocation"
                type="number"
                value={formData.flourAllocation}
                onChange={(e) => handleInputChange('flourAllocation', parseInt(e.target.value) )}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-lastPayment" className="text-amber-700 font-medium">
                تاريخ آخر دفعة
              </Label>
              <Input
                id="edit-lastPayment"
                type="date"
                value={formData.lastPayment}
                onChange={(e) => handleInputChange('lastPayment', e.target.value)}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-lastPaymentAmount" className="text-amber-700 font-medium">
                مبلغ آخر دفعة (جنيه)
              </Label>
              <Input
                id="edit-lastPaymentAmount"
                type="number"
                step="0.01"
                value={formData.lastPaymentAmount}
                onChange={(e) => handleInputChange('lastPaymentAmount', parseFloat(e.target.value) )}
                className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-debtAmount" className="text-amber-700 font-medium">
              المبلغ المدان (جنيه)
            </Label>
            <Input
              id="edit-debtAmount"
              type="number"
              step="0.01"
              value={formData.debtAmount}
              onChange={(e) => handleInputChange('debtAmount', parseFloat(e.target.value) )}
              className="bg-white border-amber-200 focus:border-amber-400 focus:ring-amber-400"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-notes" className="text-amber-700 font-medium">
              ملاحظات
            </Label>
            <Textarea
              id="edit-notes"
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
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-medium transition-all duration-200 transform hover:scale-105"
              disabled={isLoading}
            >
              {isLoading ? 'جاري التحديث...' : 'تحديث'}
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

export default EditPersonForm;