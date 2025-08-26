import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';


export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
const router = inject(Router);
const tokenPayload = parseJwt(localStorage.getItem('token'));
const required: string[] = route.data?.['roles'] ?? [];
if (!required.length) return true;
const ok = !!tokenPayload && required.includes(tokenPayload['role'] || tokenPayload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']);
if (!ok) {
router.navigateByUrl('/');
return false;
}
return true;
};


function parseJwt(token: string | null): any | null {
try {
if (!token) return null; const payload = token.split('.')[1];
return JSON.parse(atob(payload));
} catch { return null; }
}