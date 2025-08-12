import React, { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Person } from './AddPersonForm';
import { Phone, StickyNote, Calendar } from 'lucide-react';
import { PiBreadFill } from "react-icons/pi";
import { GiFlour } from "react-icons/gi";

interface PersonCardProps {
  person: Person;
  onEdit?: (person: Person) => void;
  onDelete?: (id: string) => void;
  onRecordFlour?: (person: Person) => void;
  onView?: (person: Person) => void;
}

const PersonCard = memo(({ person, onEdit, onDelete, onRecordFlour, onView }: PersonCardProps) => {
  const formatDateToArabic = (dateString: string) => {
    if (!dateString) return 'غير محدد';
    const date = new Date(dateString);
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${date.getDate()} ${arabicMonths[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getCurrentMonthInArabic = () => {
    const now = new Date();
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${arabicMonths[now.getMonth()]} ${now.getFullYear()}`;
  };

  const calculateMonthlyFlour = () => person.flourAllocation * 10;

  const getCurrentMonthStats = () => {
    const currentMonth = getCurrentMonthInArabic();
    return person.monthlyFlourStats?.find(stat => stat.month === currentMonth)?.totalFlour || 0;
  };

  const getDebtStatusColor = () => {
    if (person.debtAmount > 0) return 'text-red-600';
    if (person.debtAmount < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  return (
    <Card className="relative overflow-hidden rounded-xl border border-amber-200 bg-gradient-to-br from-white to-amber-50/50 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
      
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-3 text-lg font-semibold text-amber-900">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
            {person.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="text-lg">{person.name}</div>
            <div className="text-xs text-amber-600">{person.familyMembers} أفراد</div>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 p-4">
        <div className="flex items-center gap-2 text-sm text-amber-800">
          <Phone size={16} />
          {person.phone ? (
            <span className="font-medium">{person.phone}</span>
          ) : (
            <span className="text-gray-400 italic">لا يوجد رقم هاتف</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-amber-800">
          <div className="flex items-center gap-2">
            <PiBreadFill size={16} />
            <span>{person.breadAllocation} عيش</span>
          </div>
          <div className="flex items-center gap-2">
            <GiFlour size={16} />
            <span>{person.flourAllocation} دقيق</span>
          </div>
        </div>

        <div className="bg-amber-50 rounded-lg p-3 shadow-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-amber-700">مبلغ آخر دفعة:</span>
            <span className="font-medium">{person.lastPaymentAmount || 0} جنيه</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-amber-700">تاريخ آخر دفعة:</span>
            <span className="font-medium">{person.lastPayment ? formatDateToArabic(person.lastPayment) : 'غير محدد'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-amber-700">المبلغ المدان:</span>
            <span className={`font-medium ${getDebtStatusColor()}`}>
              {person.debtAmount} جنيه
            </span>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3 shadow-sm">
        <div className="text-sm font-medium text-blue-800 mb-2">إحصائيات الدقيق الشهرية</div>
        <div className="flex justify-between text-sm">
          <span>المطلوب شهريًا:</span>
          <span className="font-medium">{calculateMonthlyFlour()} كيلو</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>المسجل هذا الشهر:</span>
          <span className="font-medium">{getCurrentMonthStats()} كيلو</span>
        </div>
        {person.monthlyFlourStats?.find(stat => stat.month === getCurrentMonthInArabic())?.receiptDate && (
          <div className="flex justify-between text-sm">
            <span>تاريخ الاستلام:</span>
            <span className="font-medium">
              {formatDateToArabic(person.monthlyFlourStats.find(stat => stat.month === getCurrentMonthInArabic())!.receiptDate!)}
            </span>
          </div>
        )}
      </div>

      {person.monthlyFlourStats?.length > 0 && (
        <div className="bg-green-50 rounded-lg p-3 shadow-sm">
          <div className="text-sm font-medium text-green-800 mb-2">سجل الدقيق الشهري</div>
          <div className="space-y-1 max-h-24 overflow-y-auto custom-scrollbar">
            {person.monthlyFlourStats.slice(0, 3).map((stat, index) => (
              <div key={index} className="text-xs">
                <div className="flex justify-between">
                  <span className="text-green-600">{stat.month}</span>
                  <span className="font-medium">{stat.totalFlour} كيلو</span>
                </div>
                {stat.receiptDate && (
                  <div className="flex justify-between">
                    <span className="text-green-600">تاريخ الاستلام:</span>
                    <span className="font-medium">{formatDateToArabic(stat.receiptDate)}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

        {person.notes && (
          <div className="flex items-start gap-2 text-sm text-amber-800">
            <StickyNote size={16} />
            <span>{person.notes}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-amber-600 border-t border-amber-200 pt-3">
          <Calendar size={16} />
          <span>تم الإضافة: {formatDateToArabic(person.createdAt)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-3">
          {onView && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onView(person)}
              className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50 transition-all duration-200 text-xs"
            >
              👁️ تفاصيل
            </Button>
          )}
          {onRecordFlour && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRecordFlour(person)}
              className="flex-1 border-green-300 text-green-700 hover:bg-green-50 transition-all duration-200 text-xs"
            >
              📊 تسجيل دقيق
            </Button>
          )}
          {onEdit && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(person)}
              className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50 transition-all duration-200 text-xs"
            >
              ✏️ تعديل
            </Button>
          )}
          {onDelete && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(person.id)}
              className="flex-1 border-red-300 text-red-700 hover:bg-red-50 transition-all duration-200 text-xs"
            >
              🗑️ حذف
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
});

PersonCard.displayName = 'PersonCard';

export default PersonCard;