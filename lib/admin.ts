export function isAdminUid(...uids: string[]) {
  const adminUids = (process.env.ADMIN_UIDS || '')
    .split(/[\s,]+/)
    .map((value) => value.trim())
    .filter(Boolean);

  return uids.some((uid) => adminUids.includes(uid));
}