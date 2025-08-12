import { supabase } from '@/integrations/supabase/client';
import { Person } from '@/integrations/supabase/types';

// Sign in with email and password
export async function signInWithEmail(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Sign out
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
    return { error: null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Get current session
export async function getSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      throw new Error(error.message);
    }
    return { session: data.session, error: null };
  } catch (error) {
    return { session: null, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Fetch all people for the authenticated user
export async function fetchPeople() {
  try {
    const { data, error } = await supabase
      .from('people')
      .select('id,name,phone,notes,family_members,debt_amount,monthly_flour_stats,created_at,user_id,bread_allocation,flour_allocation,last_payment,last_payment_amount')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    const mappedData = data.map((item) => ({
      id: item.id,
      name: item.name,
      phone: item.phone || '',
      notes: item.notes || '',
      familyMembers: item.family_members,
      debtAmount: item.debt_amount,
      monthlyFlourStats: item.monthly_flour_stats || [],
      createdAt: item.created_at,
      user_id: item.user_id,
      breadAllocation: item.bread_allocation || 0,
      flourAllocation: item.flour_allocation || 0,
      lastPayment: item.last_payment || null,
      lastPaymentAmount: item.last_payment_amount || 0,
    }));

    return { data: mappedData as Person[], error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Add a new person
export async function addPerson(personData: Omit<Person, 'id' | 'createdAt' | 'user_id' | 'monthlyFlourStats'>) {
  try {
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) {
      throw new Error('No authenticated user');
    }

    const newPerson = {
      id: Date.now().toString(),
      name: personData.name,
      phone: personData.phone,
      notes: personData.notes,
      family_members: personData.familyMembers,
      debt_amount: personData.debtAmount,
      monthly_flour_stats: [],
      created_at: new Date().toISOString(),
      user_id: sessionData.session.user.id,
      bread_allocation: personData.breadAllocation,
      flour_allocation: personData.flourAllocation,
      last_payment: personData.lastPayment,
      last_payment_amount: personData.lastPaymentAmount,
    };

    const { data, error } = await supabase
      .from('people')
      .insert([newPerson])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    const mappedData = {
      id: data.id,
      name: data.name,
      phone: data.phone || '',
      notes: data.notes || '',
      familyMembers: data.family_members,
      debtAmount: data.debt_amount,
      monthlyFlourStats: data.monthly_flour_stats || [],
      createdAt: data.created_at,
      user_id: data.user_id,
      breadAllocation: data.bread_allocation || 0,
      flourAllocation: data.flour_allocation || 0,
      lastPayment: data.last_payment || null,
      lastPaymentAmount: data.last_payment_amount || 0,
    };

    return { data: mappedData as Person, error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Update a person
export async function updatePerson(updatedPerson: Person) {
  try {
    const { data, error } = await supabase
      .from('people')
      .update({
        name: updatedPerson.name,
        phone: updatedPerson.phone,
        notes: updatedPerson.notes,
        family_members: updatedPerson.familyMembers,
        debt_amount: updatedPerson.debtAmount,
        monthly_flour_stats: updatedPerson.monthlyFlourStats,
        bread_allocation: updatedPerson.breadAllocation,
        flour_allocation: updatedPerson.flourAllocation,
        last_payment: updatedPerson.lastPayment,
        last_payment_amount: updatedPerson.lastPaymentAmount,
      })
      .eq('id', updatedPerson.id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    const mappedData = {
      id: data.id,
      name: data.name,
      phone: data.phone || '',
      notes: data.notes || '',
      familyMembers: data.family_members,
      debtAmount: data.debt_amount,
      monthlyFlourStats: data.monthly_flour_stats || [],
      createdAt: data.created_at,
      user_id: data.user_id,
      breadAllocation: data.bread_allocation || 0,
      flourAllocation: data.flour_allocation || 0,
      lastPayment: data.last_payment || null,
      lastPaymentAmount: data.last_payment_amount || 0,
    };

    return { data: mappedData as Person, error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Delete a person
export async function deletePerson(id: string) {
  try {
    const { error } = await supabase
      .from('people')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return { error: null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}