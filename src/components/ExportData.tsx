import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Download } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Person } from '@/integrations/supabase/types';

interface ExportDataProps {
  people: Person[];
}

const ExportData = ({ people }: ExportDataProps) => {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState<'csv' | 'json' | null>(null);

  // دالة لتنظيف النصوص لملف CSV
  const escapeCSV = (value: string | number | undefined | null) => {
    if (value === undefined || value === null) return '';
    return `"${String(value).replace(/"/g, '""')}"`;
  };

  // دالة لتحويل التاريخ إلى صيغة عربية
  const formatDateToArabic = (dateString: string | undefined) => {
    if (!dateString) return 'غير محدد';
    const date = new Date(dateString);
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${date.getDate()} ${arabicMonths[date.getMonth()]} ${date.getFullYear()}`;
  };

  const exportToCSV = () => {
    if (people.length === 0) {
      toast({
        title: 'لا توجد بيانات',
        description: 'لا يوجد زبائن لتصدير بياناتهم',
        variant: 'destructive',
      });
      return;
    }

    setIsExporting('csv');
    const headers = [
      'الاسم',
      'رقم الهاتف',
      'عدد الأفراد',
      'تقسيمة العيش',
      'تقسيمة الدقيق',
      'آخر دفعة',
      'مبلغ آخر دفعة',
      'المبلغ المدان',
      'الملاحظات',
      'تاريخ الإضافة',
      'إحصائيات الدقيق الشهرية',
    ];

    const csvContent = [
      headers.join(','),
      ...people.map((person) =>
        [
          escapeCSV(person.name),
          escapeCSV(person.phone),
          person.familyMembers || 0,
          person.breadAllocation || 0,
          person.flourAllocation || 0,
          escapeCSV(person.lastPayment ? formatDateToArabic(person.lastPayment) : ''),
          person.lastPaymentAmount || 0,
          person.debtAmount || 0,
          escapeCSV(person.notes),
          escapeCSV(formatDateToArabic(person.createdAt)),
          escapeCSV(
            person.monthlyFlourStats
              ?.map((stat) => 
                `${stat.month}: ${stat.totalFlour} كجم${stat.receiptDate ? ` (${formatDateToArabic(stat.receiptDate)})` : ''}`
              )
              .join('; ') || 'لا توجد إحصائيات'
          ),
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `بيانات_الفرن_${new Date().toISOString().split('T')[0]}.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: 'تم التصدير بنجاح',
      description: `تم تصدير بيانات ${people.length} زبون إلى ملف CSV`,
    });
    setIsExporting(null);
  };

  const exportToJSON = () => {
    if (people.length === 0) {
      toast({
        title: 'لا توجد بيانات',
        description: 'لا يوجد زبائن لتصدير بياناتهم',
        variant: 'destructive',
      });
      return;
    }

    setIsExporting('json');
    const exportData = {
      exportDate: new Date().toISOString(),
      totalRecords: people.length,
      data: people.map((person) => ({
        name: person.name,
        phone: person.phone || null,
        familyMembers: person.familyMembers || 0,
        breadAllocation: person.breadAllocation || 0,
        flourAllocation: person.flourAllocation || 0,
        lastPayment: person.lastPayment || null,
        lastPaymentAmount: person.lastPaymentAmount || 0,
        debtAmount: person.debtAmount || 0,
        notes: person.notes || null,
        createdAt: new Date(person.createdAt).toISOString(),
        monthlyFlourStats: person.monthlyFlourStats?.map((stat) => ({
          month: stat.month,
          totalFlour: stat.totalFlour,
          receiptDate: stat.receiptDate || null,
        })) || [],
      })),
    };

    const jsonContent = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `بيانات_الفرن_${new Date().toISOString().split('T')[0]}.json`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: 'تم التصدير بنجاح',
      description: `تم تصدير بيانات ${people.length} زبون إلى ملف JSON`,
    });
    setIsExporting(null);
  };

  return (
    <TooltipProvider>
      <div className="flex flex-row gap-2 p-2 bg-gray-50 rounded-lg shadow-sm w-full max-w-md mx-auto">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={exportToCSV}
              disabled={isExporting === 'csv'}
              className="border-green-300 text-green-700 hover:bg-green-50 flex items-center gap-2"
            >
              {isExporting === 'csv' ? (
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              ) : (
                <span>📊</span>
              )}
              CSV
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>تصدير البيانات إلى ملف CSV متوافق مع Excel</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={exportToJSON}
              disabled={isExporting === 'json'}
              className="border-blue-300 text-blue-700 hover:bg-blue-50 flex items-center gap-2"
            >
              {isExporting === 'json' ? (
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              ) : (
                <span>📄</span>
              )}
              JSON
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>تصدير البيانات إلى ملف JSON للاستخدام التقني</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};

export default ExportData;