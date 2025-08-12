import React, { memo, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Person } from './AddPersonForm';
import { ChevronLeft, Phone, Users, DollarSign, Wheat, Notebook } from 'lucide-react';

interface PersonDetailsProps {
  person: Person;
  onEdit?: (person: Person) => void;
  onDelete?: (id: string) => void;
  onRecordFlour?: (person: Person) => void;
  onBack?: () => void;
}

const PersonDetails = memo(({ person, onEdit, onDelete, onRecordFlour, onBack }: PersonDetailsProps) => {
  const formatDateToArabic = (dateString: string) => {
    if (!dateString) return 'غير محدد';
    const date = new Date(dateString);
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${date.getDate()} ${arabicMonths[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getCurrentMonthInArabic = useMemo(() => {
    const now = new Date();
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${arabicMonths[now.getMonth()]} ${now.getFullYear()}`;
  }, []);

  const calculateMonthlyFlour = () => person.flourAllocation * 10;

  const getCurrentMonthStats = () => {
    const currentMonth = getCurrentMonthInArabic;
    const currentStats = person.monthlyFlourStats?.find(stat => stat.month === currentMonth);
    return currentStats?.totalFlour || 0;
  };

  const getDebtStatusColor = () => {
    if (person.debtAmount > 0) return 'text-red-600';
    if (person.debtAmount < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-md">
              {person.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-amber-800">{person.name}</h1>
              <p className="text-sm sm:text-lg text-amber-600">{person.familyMembers} أفراد</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {onRecordFlour && (
              <Button
                size="sm"
                onClick={() => onRecordFlour(person)}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs sm:text-sm"
              >
                📊 تسجيل دقيق
              </Button>
            )}
            {onEdit && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(person)}
                className="border-blue-300 text-blue-700 hover:bg-blue-50 text-xs sm:text-sm"
              >
                ✏️ تعديل
              </Button>
            )}
            {onDelete && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(person.id)}
                className="border-red-300 text-red-700 hover:bg-red-50 text-xs sm:text-sm"
              >
                🗑️ حذف
              </Button>
            )}
            {onBack && (
              <Button
                variant="outline"
                size="sm"
                onClick={onBack}
                className="border-amber-300 text-amber-700 hover:bg-amber-50 text-xs sm:text-sm"
              >
                <ChevronLeft size={16} className="ml-1" />
                رجوع
              </Button>
            )}
          </div>
        </div>

        {/* Main Information Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {/* Contact Information */}
          <Card className="border-amber-200 bg-white/80 backdrop-blur-sm shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-amber-800 flex items-center gap-2 text-base sm:text-lg">
                <Phone size={16} />
                معلومات التواصل
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">رقم الهاتف:</span>
                <span className="font-semibold">{person.phone || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">تاريخ الإضافة:</span>
                <span className="font-semibold">{formatDateToArabic(person.createdAt)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Family Information */}
          <Card className="border-amber-200 bg-white/80 backdrop-blur-sm shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-amber-800 flex items-center gap-2 text-base sm:text-lg">
                <Users size={16} />
                معلومات العائلة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">عدد الأفراد:</span>
                <span className="font-semibold text-lg">{person.familyMembers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">تقسيمة العيش:</span>
                <span className="font-semibold">{person.breadAllocation} عيش</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">تقسيمة الدقيق:</span>
                <span className="font-semibold">{person.flourAllocation} دقيق</span>
              </div>
            </CardContent>
          </Card>

          {/* Financial Information */}
          <Card className="border-amber-200 bg-white/80 backdrop-blur-sm shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-amber-800 flex items-center gap-2 text-base sm:text-lg">
                <DollarSign size={16} />
                المعلومات المالية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">مبلغ آخر دفعة:</span>
                <span className="font-semibold">{person.lastPaymentAmount || 0} جنيه</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">تاريخ آخر دفعة:</span>
                <span className="font-semibold">{person.lastPayment ? formatDateToArabic(person.lastPayment) : 'غير محدد'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-700 font-medium">المبلغ المدان:</span>
                <span className={`font-semibold text-base ${getDebtStatusColor()}`}>
                  {person.debtAmount} جنيه
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Flour Statistics */}
          <Card className="border-blue-200 bg-white/80 backdrop-blur-sm shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-blue-800 flex items-center gap-2 text-base sm:text-lg">
                <Wheat size={16} />
                إحصائيات الدقيق الشهرية
              </CardTitle>
              <CardDescription className="text-blue-600 text-xs sm:text-sm">
                تفاصيل استهلاك الدقيق لكل شهر
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="text-center bg-blue-50 rounded-lg p-3">
                  <div className="text-xl sm:text-2xl font-bold text-blue-700">{calculateMonthlyFlour()}</div>
                  <div className="text-xs sm:text-sm text-blue-600">كيلو مطلوب شهريًا</div>
                </div>
                <div className="text-center bg-green-50 rounded-lg p-3">
                  <div className="text-xl sm:text-2xl font-bold text-green-700">{getCurrentMonthStats()}</div>
                  <div className="text-xs sm:text-sm text-green-600">كيلو مسجل هذا الشهر</div>
                </div>
                <div className="text-center bg-amber-50 rounded-lg p-3">
                  <div className="text-xl sm:text-2xl font-bold text-amber-700">{getCurrentMonthInArabic}</div>
                  <div className="text-xs sm:text-sm text-amber-600">الشهر الحالي</div>
                </div>
              </div>

              {/* Monthly History */}
              {person.monthlyFlourStats && person.monthlyFlourStats.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">سجل الأشهر السابقة</h4>
                    <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto custom-scrollbar">
                      {person.monthlyFlourStats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-lg p-2 border border-blue-100 space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-700 font-medium">الشهر:</span>
                            <span className="text-blue-900 font-bold">{stat.month}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-700 font-medium">الكمية:</span>
                            <span className="text-blue-900 font-bold">{stat.totalFlour} كيلو</span>
                          </div>
                          {stat.receiptDate && (
                            <div className="flex justify-between">
                              <span className="text-blue-700 font-medium">تاريخ الاستلام:</span>
                              <span className="text-blue-900 font-bold">{formatDateToArabic(stat.receiptDate)}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </CardContent>
          </Card>

          {/* Notes */}
          {person.notes && (
            <Card className="border-green-200 bg-white/80 backdrop-blur-sm shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-green-800 flex items-center gap-2 text-base sm:text-lg">
                  <Notebook size={16} />
                  الملاحظات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700 text-sm sm:text-base leading-relaxed">{person.notes}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
});

PersonDetails.displayName = 'PersonDetails';

export default PersonDetails;