// Фильтр входит в сам запрос Prisma, в том числе при изменении и удалении.
export function ownerFilter(user) {
  return user.role === "ADMIN" ? {} : { userId: user.id };
}
export function recordFilter(user, id) {
  return { id, ...ownerFilter(user) };
}
