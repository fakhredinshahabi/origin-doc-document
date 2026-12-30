import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category, CratedDocumentModel } from '../document.model';
import { Router } from '@angular/router';
import { DocumentApi } from '../document-api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiError } from '../../../core/interceptors/error.interceptor';
// [توضیح ch5] Panel قاب عمومی صفحه است (shared) تا ظاهر لیست/جزئیات/فرم یکسان شود.
import { Panel } from '../../../shared/panel/panel';

@Component({
  // [تغییر ch5] Panel اضافه شد تا فرم داخل قاب با عنوان ثابت برود.
  imports: [FormsModule, Panel],
  selector: 'app-new-doc',
  styleUrl: './new-doc.css',
  templateUrl: './new-doc.html',
})
export class NewDoc {
  private documentService = inject(DocumentApi);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  // [توضیح] loading = آیا درخواست ذخیره در جریان است؟
  // وقتی true است: پیام «در حال ذخیره» نشان داده می‌شود و دکمه‌ی ثبت غیرفعال می‌شود
  // تا کاربر نتواند دوبار کلیک کند و دو سند ثبت شود.
  loading = signal<boolean>(false);

  // [توضیح] errorMessage = پیام خطای قابل‌فهم کاربر (از errorInterceptor می‌آید).
  // با null بودنش یعنی خطایی نیست.
  errorMessage = signal<string | null>(null);

  text: string = '';
  title: string = '';
  category: Category = 'business';

  protected addDoc() {
    // [توضیح جدید] محافظ در برابر ارسال دوباره:
    // اگر ارسال قبلی هنوز تمام نشده، این کلیک نادیده گرفته می‌شود.
    if (this.loading()) return;

    this.loading.set(true);
    // [توضیح] خطای قبلی پاک می‌شود تا پیام کهنه روی فرم جدید نماند.
    this.errorMessage.set(null);

    const body: CratedDocumentModel = {
      title: this.title,
      text: this.text,
      category: this.category,
    };

    this.documentService
      .add(body)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.loading.set(false);
          // [کد اشتباه - کامنت شد]
          // این خط اضافه بود: درخواست ارسال، همین حالا موفق شده و ما در next هستیم.
          // صدا زدن دوباره‌ی add بدون subscribe هیچ درخواستی نمی‌فرستد (Observable تنبل است)
          // و اگر کسی بعداً subscribe به آن اضافه کند، سند دو بار ثبت می‌شود.
          // this.documentService.add(body);
          this.router.navigateByUrl('/documents');
        },
        error: (err: ApiError) => {
          this.loading.set(false);
          this.errorMessage.set(err.message);
          // [کد اشتباه - کامنت شد]
          // alert اضافه بود: پیام خطا در خود قالب نمایش داده می‌شود؛
          // alert هم مزاحم است و هم جلوی دیدن فرم را می‌گیرد.
          // alert(err.message);
        },
      });
  }
}
