// Illustrative online photographs, not verified product photography.
const photoSets={
'غذای آماده':['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80','https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80'],
'محصولات دریایی':['https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=700&q=80','https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=700&q=80'],
'برنج':['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&q=80','https://images.unsplash.com/photo-1516684732162-798a0062be99?w=700&q=80'],
'مرکبات':['https://images.unsplash.com/photo-1547514701-42782101795e?w=700&q=80','https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=700&q=80'],
'محصولات شمالی':['https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700&q=80','https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&q=80']};
function productPhoto(f){if(f.photo && /^https:\/\//i.test(f.photo))return f.photo;const a=photoSets[f.cat];return a?a[(f.id-1)%a.length]:'';}
