
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Person } from './AddPersonForm';

interface StatsCardsProps {
  people: Person[];
}

const StatsCards = ({ people }: StatsCardsProps) => {
  const totalPeople = people.length;
  const totalFamilyMembers = people.reduce((sum, person) => sum + person.familyMembers, 0);
  const totalMonthlyFlour = people.reduce((sum, person) => sum + (person.flourAllocation * 10), 0);
  const totalDebt = people.reduce((sum, person) => sum + person.debtAmount, 0);

  const getCurrentMonthInArabic = () => {
    const now = new Date();
    const arabicMonths = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return `${arabicMonths[now.getMonth()]} ${now.getFullYear()}`;
  };

  // إحصائيات الدقيق للشهر الحالي
  const currentMonth = getCurrentMonthInArabic();
  const currentMonthFlourReceived = people.reduce((sum, person) => {
    const currentStats = person.monthlyFlourStats?.find(stat => stat.month === currentMonth);
    return sum + (currentStats?.totalFlour || 0);
  }, 0);

  const stats = [
    {
      title: 'إجمالي الزبائن',
      value: totalPeople,
      icon: '👥',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'إجمالي الأفراد',
      value: totalFamilyMembers,
      icon: '👨‍👩‍👧‍👦',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'الدقيق المطلوب شهرياً',
      value: `${totalMonthlyFlour} كيلو`,
      icon: '🌾',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'دقيق هذا الشهر',
      value: `${currentMonthFlourReceived} كيلو`,
      icon: '📊',
      color: 'from-purple-500 to-violet-500'
    },
    {
      title: 'إجمالي المديونية',
      value: `${totalDebt} جنيه`,
      icon: '💰',
      color: totalDebt > 0 ? 'from-red-500 to-pink-500' : 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, index) => (
        <Card key={index} className="animate-fade-in border-amber-200 bg-gradient-to-br from-white to-amber-50/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-700 flex items-center gap-2">
              <span className="text-lg">{stat.icon}</span>
              {stat.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
