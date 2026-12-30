import { Component, input, output } from '@angular/core';
import { DocumentModel } from '../document.model';
import { RouterLink } from '@angular/router';

@Component({
  // [توضیح] کارت یک سند را نشان می‌دهد؛ RouterLink لازم دارد چون عنوان سند لینک است.
  imports: [RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  // [تغییر] قبلاً input<DocumentModel | null>() بود (اختیاری) و نامش documentsListInChild بود.
  // حالا input.required است: کارت بدون سند معنی ندارد و اگر والد سند را ندهد، همان موقع خطای کامپایل می‌گیرد.
  // نام doc هم کوتاه‌تر و گویاتر است (یک سند، نه کل لیست).
  readonly doc = input.required<DocumentModel>();

  // [توضیح] output یعنی «خبر به بیرون»: کارت خودش حذف نمی‌کند، فقط شناسه‌ی سند را می‌فرستد
  // و والد (DocumentsList) تصمیم می‌گیرد و API را صدا می‌زند.
  // [تغییر] نام از removeDoc به removed عوض شد (نام متد والد هم removeDoc است؛ هم‌نامی باعث گیجی می‌شد).
  readonly removed = output<number>();
}
