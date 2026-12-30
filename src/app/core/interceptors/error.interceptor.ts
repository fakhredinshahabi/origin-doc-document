import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}
export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const message =
        err.status === 0 ? 'ارتباط با سرور برقرار نشد'
          : err.status === 401 ? 'نشست شما تمام شده است'
            : err.status === 403 ? 'اجازه‌ی دسترسی ندارید'
              : err.status === 404 ? 'مورد پیدا نشد'
                : `خطای سرور (${err.status})`;
      return throwError(() => new ApiError(err.status, message));
    }),
  );
