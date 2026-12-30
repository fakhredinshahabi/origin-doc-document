import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DocumentModel } from '../document.model';
import { DocumentApi } from '../document-api';
import { ApiError } from '../../../core/interceptors/error.interceptor';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card } from '../card/card';
// [توضیح] Panel یک قاب عمومی از پوشه‌ی shared است؛ قالب صفحه را با ظاهر یکسان می‌پیچد.
import { Panel } from '../../../shared/panel/panel';

@Component({
  // [تغییر] RouterOutlet و HttpClient (بی‌استفاده) حذف شدند چون لیست دیگر والد مسیرها نیست
  // [تغییر ch5] Card برای نمایش هر سند و Panel برای قاب صفحه اضافه شدند.
  imports: [Card, Panel],
  selector: 'app-documents-list',
  styleUrl: './documents-list.css',
  templateUrl: './documents-list.html',
})
export class DocumentsList {
  private documentService = inject(DocumentApi);
  private readonly destroyRef = inject(DestroyRef);

  readonly documentsList = signal<DocumentModel[]>([]);

  // [توضیح] loading = آیا درخواست گرفتن لیست در جریان است؟
  // در قالب تا وقتی true باشد فقط پیام «در حال بارگذاری» دیده می‌شود.
  // [تغییر] از private به protected تغییر کرد چون قالب کامپوننت باید آن را بخواند
  // (قالب Angular فقط به اعضای public/protected دسترسی دارد).
  protected loading = signal<boolean>(false);

  // [توضیح] errorMessage = پیام خطای قابل‌فهم کاربر (از errorInterceptor).
  // اگر مقدار داشته باشد، قالب به جای جدول، پیام خطا + دکمه‌ی «تلاش دوباره» نشان می‌دهد.
  // [تغییر] از private به protected تغییر کرد تا قالب بتواند آن را بخواند.
  protected errorMessage = signal<string | null>(null);

  ngOnInit() {
    // [توضیح] بار اول که صفحه ساخته می‌شود، لیست را از سرور بگیر.
    this.load();
  }

  // [توضیح] load هم در ngOnInit و هم با دکمه‌ی «تلاش دوباره» صدا زده می‌شود.
  // هر بار: اول loading روشن و خطای قبلی پاک می‌شود، بعد درخواست زده می‌شود.
  load() {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.documentService
      .getList()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (list) => {
          this.loading.set(false);
          this.documentsList.set(list);
        },
        error: (err: ApiError) => {
          this.loading.set(false);
          this.errorMessage.set(err.message);
        },
      });
  }

  protected removeDoc(id: number) {
    // [توضیح جدید] حذف هم مثل بقیه‌ی درخواست‌ها:
    // - با takeUntilDestroyed تا اگر کاربر از صفحه رفت، جواب بی‌خود پردازش نشود
    // - با error تا اگر حذف شکست خورد، کاربر پیام ببیند (قبلاً خطا بی‌صدا گم می‌شد)
    this.documentService
      .remove(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          // [کد قبلی - کامنت شد] لاگ توسعه‌ای لازم نیست
          // console.log('remove');
          // [توضیح] بعد از موفقیت، همان سند از لیست محلی حذف می‌شود (بدون درخواست دوباره)
          this.documentsList.update((list) => list.filter((d) => d.id !== id));
        },
        error: (err: ApiError) => {
          // [توضیح] اگر حذف خطا داد، پیام خطا را نشان بده؛ قالب حالت خطا + تلاش دوباره را نشان می‌دهد
          this.errorMessage.set(err.message);
        },
      });
  }
}
