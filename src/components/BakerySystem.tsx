import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AddPersonForm from './AddPersonForm';
import EditPersonForm from './EditPersonForm';
import PersonCard from './PersonCard';
import SearchBar from './SearchBar';
import StatsCards from './StatsCards';
import FilterOptions from './FilterOptions';
import ExportData from './ExportData';
import MonthlyFlourModal from './MonthlyFlourModal';
import PersonDetails from './PersonDetails';
import { ChevronLeft } from 'lucide-react';
import { fetchPeople, addPerson, updatePerson, deletePerson } from '@/hooks/auth';
import { Person } from '@/integrations/supabase/types';

interface BakerySystemProps {
  onLogout: () => void;
}

const BakerySystem = ({ onLogout }: BakerySystemProps) => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [flourModalPerson, setFlourModalPerson] = useState<Person | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const { toast } = useToast();
  const [viewingPerson, setViewingPerson] = useState<Person | null>(null);

  useEffect(() => {
    const loadPeople = async () => {
      setLoading(true);
      const { data, error } = await fetchPeople();
      if (error) {
        toast({
          title: 'خطأ',
          description: 'فشل في تحميل بيانات الزبائن',
          variant: 'destructive',
          duration: 3000,
        });
      } else {
        setPeople(data || []);
      }
      setLoading(false);
    };

    loadPeople();
  }, [toast]);

  const handleAddPerson = useCallback(
    async (personData: Omit<Person, 'id' | 'createdAt' | 'user_id' | 'monthlyFlourStats'>) => {
      const { data, error } = await addPerson(personData);
      if (error) {
        toast({
          title: 'خطأ',
          description: 'فشل في إضافة الزبون',
          variant: 'destructive',
          duration: 3000,
        });
        return;
      }

      setPeople((prev) => [data, ...prev]);
      toast({
        title: 'تمت الإضافة',
        description: `تم إضافة ${personData.name} بنجاح`,
        duration: 3000,
      });
      setShowAddForm(false);
    },
    [toast]
  );

  const handleUpdatePerson = useCallback(
    async (updatedPerson: Person) => {
      const { data, error } = await updatePerson(updatedPerson);
      if (error) {
        toast({
          title: 'خطأ',
          description: 'فشل في تحديث بيانات الزبون',
          variant: 'destructive',
          duration: 3000,
        });
        return;
      }

      setPeople((prev) =>
        prev.map((person) => (person.id === data.id ? data : person))
      );
      setEditingPerson(null);
      toast({
        title: 'تم التحديث',
        description: `تم تحديث بيانات ${updatedPerson.name} بنجاح`,
        duration: 3000,
      });
    },
    [toast]
  );

  const handleDeletePerson = useCallback(
    async (id: string) => {
      const { error } = await deletePerson(id);
      if (error) {
        toast({
          title: 'خطأ',
          description: 'فشل في حذف الزبون',
          variant: 'destructive',
          duration: 3000,
        });
        return;
      }

      setPeople((prev) => prev.filter((person) => person.id !== id));
      toast({
        title: 'تم الحذف',
        description: 'تم حذف الزبون بنجاح',
        duration: 3000,
      });
    },
    [toast]
  );

  const handleEditPerson = useCallback((person: Person) => {
    setEditingPerson(person);
    setViewingPerson(null);
  }, []);

  const handleViewPerson = useCallback((person: Person) => {
    setViewingPerson(person);
  }, []);

  const handleRecordFlour = useCallback((person: Person) => {
    setFlourModalPerson(person);
  }, []);

  const filteredPeople = useMemo(() => {
    let filtered = people;

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (person) =>
          person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          person.phone.includes(searchTerm) ||
          person.notes.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    switch (activeFilter) {
      case 'with-phone':
        filtered = filtered.filter((person) => person.phone.trim() !== '');
        break;
      case 'with-debt':
        filtered = filtered.filter((person) => person.debtAmount > 0);
        break;
      case 'large-families':
        filtered = filtered.filter((person) => person.familyMembers >= 5);
        break;
      case 'high-flour':
        filtered = filtered.filter((person) => person.flourAllocation >= 50);
        break;
      case 'recent-payment':
        filtered = filtered.filter((person) => person.lastPaymentAmount > 0);
        break;
      default:
        break;
    }

    return filtered;
  }, [people, searchTerm, activeFilter]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-amber-600 text-xl font-bold">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <header className="bg-white/90 backdrop-blur-sm border-b border-amber-200 sticky top-0 z-20">
        <div className="container mx-auto px-3 py-3 sm:py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-xl">🔥</span>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-amber-800">نظام إدارة الفرن</h1>
                <p className="text-xs sm:text-sm text-amber-600 hidden sm:block">
                  إدارة شاملة للزبائن والبيانات
                </p>
              </div>
            </div>
            <div className="flex items-center ">
              <ExportData people={people} />
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="border-amber-300 text-amber-700 hover:bg-amber-50 text-xs sm:text-sm"
              >
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {viewingPerson ? (
          <div className="mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewingPerson(null)}
              className="mb-3 text-amber-700 hover:bg-amber-50"
            >
              <ChevronLeft size={16} className="mr-1" />
              العودة
            </Button>
            <PersonDetails
              person={viewingPerson}
              onEdit={handleEditPerson}
              onDelete={handleDeletePerson}
              onRecordFlour={handleRecordFlour}
              onBack={() => setViewingPerson(null)}
            />
          </div>
        ) : (
          <>
            <div className="mb-4 sm:mb-6">
              <StatsCards people={people} />
            </div>

            {showAddForm ? (
              <div className="mb-4 sm:mb-6">
                <AddPersonForm
                  onAddPerson={handleAddPerson}
                  onCancel={() => setShowAddForm(false)}
                />
              </div>
            ) : editingPerson ? (
              <div className="mb-4 sm:mb-6">
                <EditPersonForm
                  person={editingPerson}
                  onUpdatePerson={handleUpdatePerson}
                  onCancel={() => setEditingPerson(null)}
                />
              </div>
            ) : (
              <>
                <div className="mb-4 sm:mb-6">
                  <Card className="border-amber-200 bg-white/80 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <CardTitle className="text-amber-800 flex items-center gap-2 text-base sm:text-lg">
                            <span>👥</span>
                            قائمة الزبائن
                          </CardTitle>
                          <CardDescription className="text-amber-600 text-xs sm:text-sm">
                            إجمالي الزبائن: {people.length} | المعروض: {filteredPeople.length}
                          </CardDescription>
                        </div>
                        <Button
                          onClick={() => setShowAddForm(true)}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs sm:text-sm transition-all duration-200"
                        >
                          ➕ إضافة زبون
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-center mb-4 sm:mb-6">
                        <SearchBar
                          searchTerm={searchTerm}
                          onSearchChange={setSearchTerm}
                          placeholder="ابحث بالاسم أو الهاتف..."
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mb-4 sm:mb-6">
                  <FilterOptions
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                  />
                </div>
              </>
            )}

            {!showAddForm && !editingPerson && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {filteredPeople.length > 0 ? (
                  filteredPeople.map((person) => (
                    <PersonCard
                      key={person.id}
                      person={person}
                      onEdit={handleEditPerson}
                      onDelete={handleDeletePerson}
                      onRecordFlour={handleRecordFlour}
                      onView={handleViewPerson}
                    />
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-8 sm:py-12">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                      <span className="text-xl sm:text-2xl">🔍</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-medium text-amber-800 mb-2">
                      {searchTerm || activeFilter !== 'all' ? 'لا توجد نتائج' : 'لا يوجد زبائن'}
                    </h3>
                    <p className="text-amber-600 text-xs sm:text-sm text-center px-4">
                      {searchTerm || activeFilter !== 'all'
                        ? `لم يتم العثور على نتائج للبحث أو الفلتر المحدد`
                        : 'ابدأ بإضافة زبائن جدد لإدارة الفرن'}
                    </p>
                    {(searchTerm || activeFilter !== 'all') && (
                      <div className="flex flex-col sm:flex-row gap-2 mt-3 sm:mt-4">
                        {searchTerm && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSearchTerm('')}
                            className="border-amber-300 text-amber-700 hover:bg-amber-50 text-xs sm:text-sm"
                          >
                            مسح البحث
                          </Button>
                        )}
                        {activeFilter !== 'all' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setActiveFilter('all')}
                            className="border-amber-300 text-amber-700 hover:bg-amber-50 text-xs sm:text-sm"
                          >
                            مسح الفلتر
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <MonthlyFlourModal
        person={flourModalPerson}
        isOpen={!!flourModalPerson}
        onClose={() => setFlourModalPerson(null)}
        onUpdatePerson={handleUpdatePerson}
      />
    </div>
  );
};

export default BakerySystem;