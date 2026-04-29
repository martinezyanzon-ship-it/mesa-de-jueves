'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { serviceClient } from './supabase';
import {
  isAuthenticated,
  setAuthCookie,
  clearAuthCookie,
  checkPassword,
} from './auth';
import { CRITERIA } from './constants';

function requireAuth() {
  if (!isAuthenticated()) {
    redirect('/admin/login');
  }
}

export async function loginAction(prevState, formData) {
  const password = formData.get('password')?.toString() || '';
  if (!checkPassword(password)) {
    return { error: 'Clave incorrecta' };
  }
  setAuthCookie();
  redirect('/admin');
}

export async function logoutAction() {
  clearAuthCookie();
  redirect('/admin/login');
}

export async function createPlaceAction(formData) {
  requireAuth();
  const supabase = serviceClient();

  const name = formData.get('name')?.toString().trim();
  const category = formData.get('category')?.toString();
  const priceRange = formData.get('priceRange')?.toString() || null;
  const address = formData.get('address')?.toString().trim() || null;
  const notes = formData.get('notes')?.toString().trim() || null;
  const photoFile = formData.get('photo');

  if (!name || !category) throw new Error('Faltan datos obligatorios');

  let photo_url = null;
  if (photoFile && typeof photoFile === 'object' && photoFile.size > 0) {
    const ext = (photoFile.name?.split('.').pop() || 'jpg').toLowerCase();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const buffer = Buffer.from(await photoFile.arrayBuffer());
    const { error: upErr } = await supabase.storage
      .from('places')
      .upload(path, buffer, {
        contentType: photoFile.type || 'image/jpeg',
        upsert: false,
      });
    if (upErr) throw new Error('Error subiendo foto: ' + upErr.message);
    photo_url = supabase.storage.from('places').getPublicUrl(path).data.publicUrl;
  }

  const { data, error } = await supabase
    .from('places')
    .insert({
      name,
      category,
      price_range: priceRange,
      address,
      notes,
      photo_url,
    })
    .select()
    .single();
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/lugares');
  redirect(`/admin/lugares/${data.id}`);
}

export async function updatePlaceAction(formData) {
  requireAuth();
  const supabase = serviceClient();

  const id = formData.get('id')?.toString();
  const name = formData.get('name')?.toString().trim();
  const category = formData.get('category')?.toString();
  const priceRange = formData.get('priceRange')?.toString() || null;
  const address = formData.get('address')?.toString().trim() || null;
  const notes = formData.get('notes')?.toString().trim() || null;
  const photoFile = formData.get('photo');

  if (!id || !name || !category) throw new Error('Faltan datos');

  const updateData = {
    name,
    category,
    price_range: priceRange,
    address,
    notes,
  };

  if (photoFile && typeof photoFile === 'object' && photoFile.size > 0) {
    const ext = (photoFile.name?.split('.').pop() || 'jpg').toLowerCase();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const buffer = Buffer.from(await photoFile.arrayBuffer());
    const { error: upErr } = await supabase.storage
      .from('places')
      .upload(path, buffer, {
        contentType: photoFile.type || 'image/jpeg',
      });
    if (upErr) throw new Error('Error subiendo foto: ' + upErr.message);
    updateData.photo_url = supabase.storage
      .from('places')
      .getPublicUrl(path).data.publicUrl;
  }

  const { error } = await supabase
    .from('places')
    .update(updateData)
    .eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/lugares');
  revalidatePath(`/lugares/${id}`);
  redirect(`/admin/lugares/${id}`);
}

export async function deletePlaceAction(formData) {
  requireAuth();
  const supabase = serviceClient();
  const id = formData.get('id')?.toString();
  if (!id) throw new Error('Falta id');

  const { error } = await supabase.from('places').delete().eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/lugares');
  redirect('/admin');
}

export async function submitVoteAction(formData) {
  requireAuth();
  const supabase = serviceClient();

  const placeId = formData.get('placeId')?.toString();
  const memberId = formData.get('memberId')?.toString();
  const comment = formData.get('comment')?.toString().trim() || null;
  const tableNotes = formData.get('tableNotes')?.toString().trim() || null;

  if (!placeId || !memberId) throw new Error('Faltan datos');

  const scores = {};
  for (const c of CRITERIA) {
    const v = parseInt(formData.get(`score_${c.id}`)?.toString() || '0', 10);
    if (v >= 1 && v <= 10) scores[c.id] = v;
  }

  const { error } = await supabase.from('votes').upsert(
    {
      place_id: placeId,
      member_id: memberId,
      scores,
      comment,
      table_notes: tableNotes,
      voted_at: new Date().toISOString(),
    },
    { onConflict: 'place_id,member_id' }
  );

  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/lugares');
  revalidatePath(`/lugares/${placeId}`);
  redirect(`/admin/lugares/${placeId}`);
}

export async function deleteVoteAction(formData) {
  requireAuth();
  const supabase = serviceClient();
  const id = formData.get('id')?.toString();
  const placeId = formData.get('placeId')?.toString();
  if (!id) throw new Error('Falta id');

  const { error } = await supabase.from('votes').delete().eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/lugares');
  if (placeId) revalidatePath(`/lugares/${placeId}`);
  redirect(`/admin/lugares/${placeId || ''}`);
}

export async function updateMemberAction(formData) {
  requireAuth();
  const supabase = serviceClient();
  const id = formData.get('id')?.toString();
  const name = formData.get('name')?.toString().trim();
  if (!id || !name) throw new Error('Faltan datos');

  const { error } = await supabase
    .from('members')
    .update({ name })
    .eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/ajustes');
}
