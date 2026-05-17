const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwTjMZN3n-6d-Pzekj1vi5lEoXwwh2mAjVTWz1tF2ISDe8z18fc73Yh52_0qiowbn1l/exec'; 

export const submitToGoogleSheet = async (data) => {
  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      mode: 'no-cors', // Penting untuk Google Apps Script
    });
    
    // Karena mode no-cors, kita tidak bisa baca response, anggap sukses jika tidak error
    return { success: true };
  } catch (error) {
    console.error('Error submitting form:', error);
    return { success: false, error };
  }
};