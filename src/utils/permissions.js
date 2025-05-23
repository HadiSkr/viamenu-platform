export const hasPermission = (permissionName) => {
  const permissions = JSON.parse(localStorage.getItem('userPermissions')) || [];
  return permissions.includes(permissionName);
};